/**
 * One-off: make saved content host-free.
 *
 *   npx tsx scripts/relativize-uploads.ts            dry run (prints what would change)
 *   npx tsx scripts/relativize-uploads.ts --apply    write the change
 *
 * Rewrites  http://localhost:4000/uploads/x.webp  ->  /uploads/x.webp  in every string of every
 * collection (page sections, pages, media records, blogs, ...). The website maps /uploads/* to the CMS
 * (frontend/next.config.ts rewrites), so the same content works on localhost and on the live domain.
 * Refuses to run against a non-local database unless --allow-remote is given.
 */
import { connect, disconnect } from "./_db";

const APPLY = process.argv.includes("--apply");
const ALLOW_REMOTE = process.argv.includes("--allow-remote");

const hosts = ["localhost:4000", "127.0.0.1:4000"];
if (process.env.APP_URL) {
  try {
    hosts.push(new URL(process.env.APP_URL).host);
  } catch {
    /* ignore */
  }
}
const esc = (h: string) => h.split(".").join("[.]");
const RE = new RegExp("https?://(?:" + [...new Set(hosts)].map(esc).join("|") + ")(/uploads/)", "gi");

let hits = 0;
function walk(v: unknown): unknown {
  if (typeof v === "string") {
    const n = v.replace(RE, (_m, p) => {
      hits++;
      return p;
    });
    return n;
  }
  if (Array.isArray(v)) return v.map(walk);
  if (v && typeof v === "object" && !(v as { _bsontype?: string })._bsontype && !(v instanceof Date)) {
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) o[k] = walk(x);
    return o;
  }
  return v;
}

async function main() {
  const uri = process.env.MONGODB_URI || "";
  if (!ALLOW_REMOTE && !/127\.0\.0\.1|localhost/.test(uri)) throw new Error("Not a local database - pass --allow-remote if you mean it.");
  const mongoose = await connect();
  const db = mongoose.connection.db!;
  const cols = (await db.listCollections().toArray()).map((c) => c.name).filter((n) => !n.startsWith("system.") && n !== "activitylogs");
  let docsChanged = 0;
  for (const name of cols) {
    const col = db.collection(name);
    let changed = 0;
    for await (const doc of col.find({})) {
      const before = hits;
      const { _id, ...rest } = doc as Record<string, unknown> & { _id: unknown };
      const next = walk(rest) as Record<string, unknown>;
      if (hits !== before) {
        changed++;
        if (APPLY) await col.replaceOne({ _id } as never, { _id, ...next } as never);
      }
    }
    if (changed) console.log(`${name}: ${changed} document(s)`);
    docsChanged += changed;
  }
  console.log(`${APPLY ? "Updated" : "Would update"} ${docsChanged} document(s), ${hits} URL(s).${APPLY ? "" : "  Run again with --apply to write."}`);
  await disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
