import "server-only";
import { NextResponse } from "next/server";
import { corsHeaders } from "./security";

/**
 * JSON for the public read API. Never cached at the edge: the website keeps its own tag-based cache, and
 * a second cache here made it re-read the PREVIOUS version right after an admin save (one change behind).
 */
export function publicJson(req: Request, data: unknown, status = 200, preview = false) {
  return NextResponse.json(status === 200 ? { success: true, data } : { success: false, message: String(data) }, {
    status,
    headers: { ...corsHeaders(req), "Cache-Control": "no-store" },
  });
}
