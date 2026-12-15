import { handle, ok } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { signVideoUpload } from "@/lib/services/media";

/** Signed parameters so the browser can upload a video straight to Cloudinary. */
export const POST = handle(async (req: Request) => {
  await requireUser(req, "media.write");
  return ok(signVideoUpload());
});
