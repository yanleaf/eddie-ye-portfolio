import portfolio from "@/content/portfolio.json";

/**
 * 內容資料層
 * ------------------------------------------------------------
 * 目前：直接讀 content/portfolio.json（改文字、換圖片路徑都在那裡）。
 * 之後接後台時，只需要改這支檔案：
 *   1. 後台（例如 Next.js API Routes + Prisma/SQLite，或 Payload / Sanity）
 *      提供一個回傳相同 JSON 結構的 API。
 *   2. 在 .env.local 設定 CONTENT_API_URL。
 *   3. 下面的 getPortfolioContent() 會自動改抓 API，頁面完全不用動。
 */

export type Project = {
  slug: string;
  index: string;
  label: string;
  title: string;
  subtitle: string;
  summary: string;
  tags: string[];
  tools: string;
  cover: string;
  gallery: { src: string; caption: string; wide?: boolean; tall?: boolean }[];
  externalUrl?: string;
  challenge: string;
  role: string;
  process: string[];
  outcome: string;
  lesson: string;
  retrospective: string;
};

export type PortfolioContent = Omit<typeof portfolio, "projects"> & { projects: Project[] };

export async function getPortfolioContent(): Promise<PortfolioContent> {
  const apiUrl = process.env.CONTENT_API_URL;

  if (apiUrl) {
    const res = await fetch(apiUrl, {
      headers: process.env.CONTENT_API_TOKEN
        ? { Authorization: `Bearer ${process.env.CONTENT_API_TOKEN}` }
        : undefined,
      // 後台更新後最多 60 秒生效；想即時生效可改成 cache: "no-store"
      next: { revalidate: 60 },
    });
    if (res.ok) return (await res.json()) as PortfolioContent;
    // API 掛掉時退回本機 JSON，網站不會開天窗
    console.warn(`CONTENT_API_URL fetch failed (${res.status}), falling back to local JSON.`);
  }

  return portfolio as unknown as PortfolioContent;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const content = await getPortfolioContent();
  return content.projects.find((p) => p.slug === slug);
}
