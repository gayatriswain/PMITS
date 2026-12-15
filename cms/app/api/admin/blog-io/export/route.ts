import { handle, HttpError } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { logActivity } from "@/lib/activity";
import { csvTemplate, exportBlogsCsv, exportBlogsJson } from "@/lib/blog-io/export";

/** GET /api/admin/blog-io/export?format=json|csv[&status=&category=&q=] - the file download. ?template=1 gives an empty CSV to fill in. */
export const GET = handle(async (req: Request) => {
  const user = await requireUser(req, "content.read");
  const sp = new URL(req.url).searchParams;
  const stamp = new Date().toISOString().slice(0, 10);
  const send = (text: string, name: string, type: string) =>
    new Response(text, { headers: { "Content-Type": `${type}; charset=utf-8`, "Content-Disposition": `attachment; filename="${name}"`, "Cache-Control": "no-store" } });

  if (sp.get("template")) return send(csvTemplate(), "blog-import-template.csv", "text/csv");
  const filter = { status: sp.get("status") ?? undefined, category: sp.get("category") ?? undefined, q: sp.get("q") ?? undefined };
  const format = sp.get("format");
  if (format === "csv") {
    const { text, count } = await exportBlogsCsv(filter);
    logActivity(user, "export", "blogs", undefined, `Exported ${count} blog post(s) as CSV`);
    return send(text, `blogs-${stamp}.csv`, "text/csv");
  }
  if (format === "json") {
    const { text, count } = await exportBlogsJson(filter);
    logActivity(user, "export", "blogs", undefined, `Exported ${count} blog post(s) as JSON`);
    return send(text, `blogs-${stamp}.json`, "application/json");
  }
  throw new HttpError(422, "Choose the format: json or csv");
});
