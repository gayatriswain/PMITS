import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { HttpError, zodErrors } from "@/lib/api";
import { corsHeaders } from "@/lib/security";
import { speedTest } from "@/lib/services/speedTest";

// Google PageSpeed needs 15-60 s for a full report
export const maxDuration = 120;

/** Website speed checker (web-hosting page): POST { url, strategy: "mobile" | "desktop" }. */
export async function POST(req: Request) {
  const headers = corsHeaders(req);
  try {
    const data = await speedTest(req, await req.json().catch(() => ({})));
    return NextResponse.json({ success: true, message: "OK", data }, { headers });
  } catch (err) {
    if (err instanceof ZodError) {
      const first = Object.values(zodErrors(err))[0] ?? "Please enter a valid website address.";
      return NextResponse.json({ success: false, message: first }, { status: 400, headers });
    }
    if (err instanceof HttpError) return NextResponse.json({ success: false, message: err.message }, { status: err.status, headers });
    console.error("[speed-test] failed", err);
    return NextResponse.json({ success: false, message: "We couldn't complete the speed test. Please try again." }, { status: 500, headers });
  }
}

export function OPTIONS(req: Request) {
  return new Response(null, { status: 204, headers: corsHeaders(req) });
}
