import { NextRequest, NextResponse } from "next/server";
import { getDefaultIndexNowUrls, submitToIndexNow } from "@/lib/seo/indexnow";

/**
 * Endpoint internal untuk memicu pengiriman URL ke IndexNow setelah deploy/rilis konten.
 * Header otorisasi: `x-indexnow-secret: <INDEXNOW_SECRET>` (jika env INDEXNOW_SECRET diset).
 */
export async function POST(request: NextRequest) {
  const secret = process.env.INDEXNOW_SECRET?.trim();
  if (secret) {
    const provided = request.headers.get("x-indexnow-secret")?.trim();
    if (provided !== secret) {
      return NextResponse.json(
        { ok: false, message: "Unauthorized" },
        { status: 401 }
      );
    }
  }

  try {
    let urls: string[] | undefined;
    const contentType = request.headers.get("content-type") ?? "";
    if (contentType.includes("application/json")) {
      const body = (await request.json().catch(() => ({}))) as { urls?: unknown };
      if (Array.isArray(body.urls)) {
        urls = body.urls.filter((item): item is string => typeof item === "string");
      }
    }

    const result = await submitToIndexNow(
      urls && urls.length > 0 ? urls : getDefaultIndexNowUrls()
    );

    return NextResponse.json(result, { status: result.ok ? 200 : result.status });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal menghubungi layanan IndexNow.";
    return NextResponse.json({ ok: false, message }, { status: 500 });
  }
}
