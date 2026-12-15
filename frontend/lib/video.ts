/**
 * A video link entered in the admin: a YouTube or Vimeo page link (played in an embedded player) or a
 * direct video file (played with <video>). Only these two hosts are ever embedded in an iframe.
 */
export type VideoSource =
  | { kind: "youtube"; id: string; embed: string; thumb: string }
  | { kind: "vimeo"; id: string; embed: string; thumb?: undefined }
  | { kind: "file"; src: string; thumb?: undefined };

const YT = /(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
const VIMEO = /vimeo\.com\/(?:video\/|channels\/[^/]+\/|groups\/[^/]+\/videos\/)?(\d{6,12})(?:\/([a-f0-9]{8,12}))?/;

export function parseVideo(url: string): VideoSource {
  const u = (url || "").trim();
  const yt = u.match(YT);
  if (yt) return { kind: "youtube", id: yt[1], embed: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`, thumb: `https://img.youtube.com/vi/${yt[1]}/hqdefault.jpg` };
  const vi = u.match(VIMEO);
  if (vi && /vimeo\.com/i.test(u)) return { kind: "vimeo", id: vi[1], embed: `https://player.vimeo.com/video/${vi[1]}?autoplay=1${vi[2] ? `&h=${vi[2]}` : ""}` };
  return { kind: "file", src: u };
}
