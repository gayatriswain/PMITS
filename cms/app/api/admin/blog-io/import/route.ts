import { after } from "next/server";
import { handle, ok, HttpError } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { connectDB } from "@/lib/mongodb";
import { ImportJob } from "@/models";
import { parseAnyFile } from "@/lib/blog-io/files";
import { previewImport, runImport } from "@/lib/blog-io/import";
import type { ImportOptions } from "@/lib/blog-io/types";

/** Downloading the pictures of a big file can take minutes. */
export const maxDuration = 300;
const MAX_FILE = 40 * 1024 * 1024;

/**
 * POST multipart: file + mode=preview|apply + status=keep|draft + images=1|0 + existing=skip|update.
 *   preview -> what would happen (nothing is saved)
 *   apply   -> starts the import in the background and returns { jobId }; poll GET ?job=<id>
 */
export const POST = handle(async (req: Request) => {
  const user = await requireUser(req, "content.write");
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!form || !file || typeof file === "string") throw new HttpError(422, "Choose a file to import");
  if (file.size > MAX_FILE) throw new HttpError(413, "The file is larger than 40 MB. Split it into smaller files.");
  const parsed = parseAnyFile(file.name, await file.text());
  const opts: ImportOptions = {
    // people who may not publish can only bring posts in as drafts
    status: form.get("status") === "draft" || !can(user.role, "content.publish") ? "draft" : "keep",
    images: form.get("images") !== "0",
    existing: form.get("existing") === "update" ? "update" : "skip",
  };

  if (form.get("mode") !== "apply") return ok(await previewImport(parsed, opts));

  await connectDB();
  const job = await ImportJob.create({ user: user.id, fileName: file.name.slice(0, 200), status: "running", progress: { phase: "Starting", done: 0, total: 0 } });
  after(async () => {
    try {
      const report = await runImport(parsed, opts, user, (progress) => ImportJob.updateOne({ _id: job._id }, { $set: { progress } }).then(() => undefined));
      await ImportJob.updateOne({ _id: job._id }, { $set: { status: "done", report } });
    } catch (e) {
      console.error("[blog import]", e);
      await ImportJob.updateOne({ _id: job._id }, { $set: { status: "failed", error: (e as Error).message.slice(0, 300) } });
    }
  });
  return ok({ jobId: String(job._id) }, "Import started", 202);
});

export const GET = handle(async (req: Request) => {
  await requireUser(req, "content.write");
  const id = new URL(req.url).searchParams.get("job") ?? "";
  if (!/^[a-f0-9]{24}$/i.test(id)) throw new HttpError(400, "Invalid identifier");
  await connectDB();
  const job = await ImportJob.findById(id, "status progress report error").lean();
  if (!job) throw new HttpError(404, "Import not found");
  return ok({ status: job.status, progress: job.progress, report: job.report, error: job.error });
});
