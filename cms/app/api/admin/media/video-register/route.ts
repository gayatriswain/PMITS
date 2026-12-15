import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { registerVideo } from "@/lib/services/media";

/** Adds a video that was uploaded straight to Cloudinary to the Media library. */
export const POST = handle(async (req: Request) => {
  const user = await requireUser(req, "media.write");
  return ok(await registerVideo(user, (await req.json().catch(() => ({}))) as Record<string, unknown>), "Video added", 201);
});
