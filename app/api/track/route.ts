import { neon } from "@neondatabase/serverless";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_PATH = 300;
const MAX_REFERRER = 500;
const MAX_UA = 300;

export async function POST(req: NextRequest) {
  const databaseUrl = process.env.DATABASE_URL;
  // 尚未設定資料庫時靜默成功，網站照常運作
  if (!databaseUrl) {
    return new NextResponse(null, { status: 204 });
  }

  let path = "";
  let referrer = "";
  try {
    const body = await req.json();
    path = typeof body?.path === "string" ? body.path.slice(0, MAX_PATH) : "";
    referrer =
      typeof body?.referrer === "string"
        ? body.referrer.slice(0, MAX_REFERRER)
        : "";
  } catch {
    return new NextResponse(null, { status: 204 });
  }

  if (!path.startsWith("/") || path.startsWith("/stats") || path.startsWith("/api")) {
    return new NextResponse(null, { status: 204 });
  }

  const userAgent = (req.headers.get("user-agent") ?? "").slice(0, MAX_UA);

  try {
    const sql = neon(databaseUrl);
    await sql`
      CREATE TABLE IF NOT EXISTS page_views (
        id serial PRIMARY KEY,
        path text NOT NULL,
        referrer text NOT NULL DEFAULT '',
        user_agent text NOT NULL DEFAULT '',
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `;
    await sql`
      INSERT INTO page_views (path, referrer, user_agent)
      VALUES (${path}, ${referrer}, ${userAgent})
    `;
  } catch {
    // 統計失敗不能影響訪客，一律吞掉錯誤
    return new NextResponse(null, { status: 204 });
  }

  return new NextResponse(null, { status: 204 });
}
