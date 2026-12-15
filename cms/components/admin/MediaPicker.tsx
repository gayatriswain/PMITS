"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FileText, Film, ImageIcon, Upload } from "lucide-react";
import { api, ApiError, qs } from "@/lib/client/api";
import { Button, EmptyState, Modal, Pagination, SearchInput, Select, Spinner, useToast } from "./ui";

export type MediaItem = {
  _id: string;
  url: string;
  filename: string;
  originalName?: string;
  title?: string;
  alt?: string;
  mimeType: string;
  size: number;
  folder?: string;
  isFrontendAsset?: boolean;
  createdAt?: string;
};

/** The frontend serves its own /public images; preview them from the website origin. */
export function mediaSrc(url: string) {
  if (!url) return "";
  if (url.startsWith("/") && !url.startsWith("/uploads/") && !url.startsWith("/api/")) return `${process.env.NEXT_PUBLIC_FRONTEND_URL || "http://localhost:3000"}${url}`;
  return url;
}

export function Thumb({ item, className = "" }: { item: Pick<MediaItem, "url" | "mimeType" | "alt">; className?: string }) {
  if (item.mimeType.startsWith("video/")) {
    // first frame of the video as its picture
    return (
      <div className={`relative flex items-center justify-center overflow-hidden bg-slate-900 ${className}`}>
        {item.mimeType !== "video/*" && <video src={`${mediaSrc(item.url)}#t=0.5`} preload="metadata" muted playsInline className="absolute inset-0 h-full w-full object-cover" />}
        <Film className="relative h-6 w-6 text-white/80 drop-shadow" />
      </div>
    );
  }
  if (!item.mimeType.startsWith("image/")) {
    return (
      <div className={`flex items-center justify-center bg-slate-100 text-slate-400 ${className}`}>
        <FileText className="h-6 w-6" />
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={mediaSrc(item.url)} alt={item.alt || ""} loading="lazy" className={`object-contain ${className}`} />;
}

/**
 * Videos are too big for the server's request limit, so the browser sends them straight to Cloudinary
 * (a signed upload) and the CMS only records the result in the Media library.
 */
export function useVideoUpload() {
  const toast = useToast();
  const [progress, setProgress] = useState<number | null>(null);
  const upload = useCallback(
    async (file: File): Promise<MediaItem | null> => {
      try {
        if (!/^video\//.test(file.type) && !/\.(mp4|webm|mov)$/i.test(file.name)) throw new Error("Choose an MP4, WebM or MOV video.");
        setProgress(0);
        const sig = await api<{ uploadUrl: string; apiKey: string; timestamp: number; folder: string; signature: string; maxMb: number }>("/api/admin/media/video-sign", { method: "POST", json: {} });
        if (file.size > sig.maxMb * 1024 * 1024) throw new Error(`Videos must be ${sig.maxMb} MB or smaller. For longer videos paste a YouTube or Vimeo link instead.`);
        const fd = new FormData();
        fd.append("file", file);
        fd.append("api_key", sig.apiKey);
        fd.append("timestamp", String(sig.timestamp));
        fd.append("folder", sig.folder);
        fd.append("signature", sig.signature);
        const result = await new Promise<Record<string, unknown>>((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.open("POST", sig.uploadUrl);
          xhr.upload.onprogress = (e) => e.lengthComputable && setProgress(Math.round((e.loaded / e.total) * 100));
          xhr.onload = () => {
            let body: Record<string, unknown> = {};
            try { body = JSON.parse(xhr.responseText); } catch { /* not JSON */ }
            if (xhr.status >= 200 && xhr.status < 300) resolve(body);
            else reject(new Error((body.error as { message?: string } | undefined)?.message ?? "Upload to Cloudinary failed"));
          };
          xhr.onerror = () => reject(new Error("Upload failed - check your connection."));
          xhr.send(fd);
        });
        const item = await api<MediaItem>("/api/admin/media/video-register", {
          method: "POST",
          json: { url: result.secure_url, publicId: result.public_id, format: result.format, bytes: result.bytes, originalName: file.name },
        });
        toast("success", "Video uploaded");
        return item;
      } catch (e) {
        toast("error", (e as Error).message);
        return null;
      } finally {
        setProgress(null);
      }
    },
    [toast],
  );
  return { upload, progress };
}

export function useUpload() {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const upload = useCallback(
    async (files: FileList | File[], folder?: string) => {
      const list = Array.from(files);
      if (!list.length) return [] as MediaItem[];
      setBusy(true);
      try {
        const fd = new FormData();
        list.forEach((f) => fd.append("file", f));
        if (folder) fd.append("folder", folder);
        const res = await fetch("/api/admin/media", { method: "POST", body: fd, credentials: "same-origin" });
        const body = await res.json().catch(() => null);
        if (!res.ok || !body?.success) throw new ApiError(res.status, body?.message ?? "Upload failed");
        toast("success", body.message);
        return body.data as MediaItem[];
      } catch (e) {
        toast("error", (e as Error).message);
        return [];
      } finally {
        setBusy(false);
      }
    },
    [toast],
  );
  return { upload, busy };
}

/** Browse / search / upload, then pick one file. */
export function MediaPicker({ onClose, onSelect, type = "image" }: { onClose: () => void; onSelect: (m: MediaItem) => void; type?: "image" | "document" | "video" | "" }) {
  const [q, setQ] = useState("");
  const [source, setSource] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: MediaItem[]; total: number; pages: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { upload, busy } = useUpload();
  const { upload: uploadVideo, progress } = useVideoUpload();

  const load = useCallback(async () => {
    setData(null);
    setData(await api(`/api/admin/media${qs({ q, page, type, source, limit: 30 })}`));
  }, [q, page, type, source]);
  useEffect(() => {
    const t = setTimeout(() => load().catch(() => setData({ items: [], total: 0, pages: 1 })), 0);
    return () => clearTimeout(t);
  }, [load]);

  return (
    <Modal title="Choose a file" onClose={onClose} size="xl">
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <SearchInput value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Search by name, title or alt text" />
        <Select value={source} onChange={(v) => { setSource(v); setPage(1); }} label="Source" options={[{ value: "", label: "All files" }, { value: "uploads", label: "Uploaded in CMS" }, { value: "website", label: "Website images" }]} />
        <div className="sm:ml-auto">
          <input ref={fileRef} type="file" multiple={type !== "video"} hidden accept={type === "document" ? ".pdf,.docx" : type === "video" ? "video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov" : "image/*"} onChange={async (e) => {
            const files = e.target.files;
            if (type === "video") {
              const one = files?.[0] ? await uploadVideo(files[0]) : null;
              e.target.value = "";
              if (one) onSelect(one);
              return;
            }
            const added = files ? await upload(files) : [];
            e.target.value = "";
            if (added.length === 1) onSelect(added[0]);
            else if (added.length) load();
          }} />
          <Button onClick={() => fileRef.current?.click()} loading={busy || progress !== null}>
            <Upload className="h-4 w-4" /> {progress !== null ? `Uploading ${progress}%` : type === "video" ? "Upload video" : "Upload"}
          </Button>
        </div>
      </div>
      {!data ? (
        <Spinner />
      ) : data.items.length === 0 ? (
        <EmptyState icon={type === "video" ? <Film className="h-6 w-6" /> : <ImageIcon className="h-6 w-6" />} title={type === "video" ? "No videos yet" : "No files found"} text={type === "video" ? "Upload a video, or close this and paste a YouTube / Vimeo link." : "Upload a file or change the search."} />
      ) : (
        <>
          <div className="grid max-h-[55vh] grid-cols-2 gap-3 overflow-y-auto sm:grid-cols-4 lg:grid-cols-6">
            {data.items.map((m) => (
              <button key={m._id} type="button" onClick={() => onSelect(m)} className="group overflow-hidden rounded-lg border border-slate-200 text-left hover:border-teal hover:ring-2 hover:ring-teal/20">
                <Thumb item={m} className="h-28 w-full bg-[repeating-conic-gradient(#f1f5f9_0_25%,#fff_0_50%)] bg-[length:16px_16px]" />
                <p className="truncate px-2 py-1.5 text-[11px] text-slate-600" title={m.url}>{m.title || m.filename}</p>
              </button>
            ))}
          </div>
          <Pagination page={page} pages={data.pages} total={data.total} onPage={setPage} />
        </>
      )}
    </Modal>
  );
}
