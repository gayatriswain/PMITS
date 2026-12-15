import { getCollection } from "@/lib/cms";
import ClientStoriesView, { type CmsTestimonial } from "./ClientStoriesView";

type Testimonial = { clientName: string; designation?: string; company?: string; content?: string; videoUrl?: string; videoThumbnail?: string; createdAt?: string };

/**
 * "Client stories" section. Uses the published entries of the CMS Testimonials module when there
 * are any; otherwise the section's own (page-editable) content. Server component: fetches once per
 * render with the usual cache/revalidation.
 */
export default async function ClientStories({ all = false }: { all?: boolean }) {
  const res = await getCollection<Testimonial>("testimonials", { limit: 100 });
  const cms: CmsTestimonial[] = (res?.items ?? []).map((t) => ({
    name: t.clientName,
    role: [t.designation, t.company].filter(Boolean).join(", "),
    quote: t.content ?? "",
    videoUrl: t.videoUrl || undefined,
    videoThumbnail: t.videoThumbnail || undefined,
    createdAt: t.createdAt,
  }));
  // Everywhere except the Testimonials page the section stays short: 6 written stories and the 2 newest videos
  return <ClientStoriesView cms={cms} maxWritten={all ? undefined : 6} maxVideos={all ? undefined : 2} />;
}
