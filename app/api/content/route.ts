import { NextResponse } from "next/server";
import { getPortfolioContent } from "@/lib/content";

/**
 * GET /api/content
 * 目前回傳 content/portfolio.json 的內容。
 * 之後做後台時，這裡就是前後端之間的介面：
 * 後台寫入資料庫 → 這支 API 讀出來 → 前端頁面照舊渲染。
 */
export async function GET() {
  const content = await getPortfolioContent();
  return NextResponse.json(content);
}
