import "server-only";
import dns from "node:dns/promises";
import net from "node:net";
import path from "node:path";
import sharp from "sharp";
import { connectDB } from "@/lib/mongodb";
import { Media } from "@/models";
import type { SessionUser } from "@/lib/auth";
import { uploadMedia } from "@/lib/services/media";

/* Downloads the pictures/PDFs an imported article uses from the old site into this CMS's media library. */

const ASSET_EXT = new Set(["jpg", "jpeg", "png", "webp", "gif", "svg", "avif", "pdf"]);
const CONVERT_EXT = new Set(["jpg", "jpeg", "png"]);
const MAX_BYTES = 25 * 1024 * 1024;
const extOf = (p: string) => path.extname(p).slice(1).toLowerCase();
/** WordPress makes copies like photo-300x200.jpg; the original is photo.jpg. */
const stripSize = (p: string) => p.replace(/-\d{2,4}x\d{2,4}(?=\.[a-z0-9]+$)/i, "");

/**
 * Identifies a downloadable file: an absolute address under /wp-content/uploads/ or /uploads/ of any site,
 * except this CMS itself. The key ignores size suffixes and query strings, so one picture is stored once.
 */
export function assetKey(url: string, ownHosts: string[]): string | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (!/^https?:$/.test(u.protocol) || ownHosts.includes(u.host)) return null;
  const m = u.pathname.match(/^\/(?:wp-content\/)?uploads\/(.+)$/i);
  if (!m) return null;
  let rel = m[1];
  try { rel = decodeURIComponent(rel); } catch { /* keep as is */ }
  if (!ASSET_EXT.has(extOf(rel))) return null;
  return `${u.host}/${stripSize(rel)}`;
}

/* ---- the server must never be tricked into reading its own network ---- */

function privateIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127);
  }
  const x = ip.toLowerCase();
  return x === "::1" || x === "::" || x.startsWith("fc") || x.startsWith("fd") || x.startsWith("fe80") || x.startsWith("::ffff:127.") || x.startsWith("::ffff:10.") || x.startsWith("::ffff:192.168.");
}

async function assertPublic(url: URL) {
  if (!/^https?:$/.test(url.protocol)) throw new Error("not http(s)");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const ips = net.isIP(host) ? [host] : (await dns.lookup(host, { all: true })).map((r) => r.address);
  if (!ips.length || ips.some(privateIp)) throw new Error("address is not public");
}

async function fetchBuffer(url: string): Promise<Buffer | null> {
  let current = url;
  for (let hop = 0; hop < 4; hop++) {
    const u = new URL(current);
    await assertPublic(u);
    const res = await fetch(u, { redirect: "manual", signal: AbortSignal.timeout(40_000), headers: { "user-agent": "Mozilla/5.0 (ProManage blog import)" } });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      current = new URL(res.headers.get("location")!, u).toString();
      continue;
    }
    if (!res.ok) return null;
    const len = Number(res.headers.get("content-length") || 0);
    if (len > MAX_BYTES) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    return buf.length > MAX_BYTES ? null : buf;
  }
  return null;
}

/**
 * Saves the file behind `url` in the media library and returns its new address (null when it cannot be fetched or is not a real
 * picture). A file imported before (same source) is reused.
 */
export async function storeAsset(user: SessionUser | null, url: string, key: string, alt?: string): Promise<string | null> {
  await connectDB();
  const known = await Media.findOne({ sourceUrl: key }, "url").lean<{ url: string }>();
  if (known) return known.url;

  const u = new URL(url);
  const original = `${u.origin}${u.pathname.replace(/\/[^/]*$/, "/")}${stripSize(decodeURIComponent(u.pathname.split("/").pop() ?? ""))}`;
  let buf: Buffer | null = null;
  for (const candidate of [...new Set([encodeURI(original), url])]) {
    for (let attempt = 0; attempt < 2 && !buf; attempt++) {
      try {
        buf = await fetchBuffer(candidate);
      } catch {
        /* retry once */
      }
    }
    if (buf) break;
  }
  if (!buf) return null;

  const ext = extOf(key);
  let name = path.basename(key);
  try {
    if (CONVERT_EXT.has(ext)) {
      buf = await sharp(buf).rotate().resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
      name = name.replace(/\.[^.]+$/, ".webp");
    } else if (ext !== "pdf" && ext !== "svg") {
      await sharp(buf).metadata(); // must be a real picture
    }
    const file = new File([new Uint8Array(buf)], name, { type: ext === "pdf" ? "application/pdf" : ext === "svg" ? "image/svg+xml" : "image/webp" });
    const doc = await uploadMedia(user, file, { folder: "blog", alt, sourceUrl: key });
    return String(doc.url);
  } catch {
    return null;
  }
}
