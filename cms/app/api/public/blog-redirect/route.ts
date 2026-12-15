import { publicBlogRedirect } from "@/lib/services/public";
import { publicJson } from "@/lib/public-api";

/** GET /api/public/blog-redirect?path=/old-post-address -> { slug } of the live blog post that took over that address. */
export async function GET(req: Request) {
  const path = new URL(req.url).searchParams.get("path") || "";
  if (!/^\/[a-z0-9][a-z0-9\-/]{0,298}$/.test(path)) return publicJson(req, "Not found", 404);
  try {
    const hit = await publicBlogRedirect(path);
    return hit ? publicJson(req, hit, 200) : publicJson(req, "Not found", 404);
  } catch (err) {
    console.error("[public/blog-redirect]", err);
    return publicJson(req, "Unavailable", 503);
  }
}

export const dynamic = "force-dynamic";
