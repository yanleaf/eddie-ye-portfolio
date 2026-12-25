import type { Metadata } from "next";
import { neon } from "@neondatabase/serverless";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "瀏覽統計",
  robots: { index: false, follow: false },
};

type PageCount = { path: string; count: number };
type RecentView = {
  path: string;
  referrer: string;
  created_at: string;
};

const wrap: React.CSSProperties = {
  maxWidth: 860,
  margin: "0 auto",
  padding: "48px 20px 80px",
  fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  lineHeight: 1.6,
};
const card: React.CSSProperties = {
  border: "1px solid #ddd",
  borderRadius: 12,
  padding: "16px 20px",
  minWidth: 160,
};
const table: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: 14,
};
const cell: React.CSSProperties = {
  borderBottom: "1px solid #eee",
  padding: "8px 10px",
  textAlign: "left",
  verticalAlign: "top",
  wordBreak: "break-all",
};

function formatTaipei(iso: string) {
  return new Intl.DateTimeFormat("zh-TW", {
    timeZone: "Asia/Taipei",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}

export default async function StatsPage({
  searchParams,
}: {
  searchParams: Promise<{ key?: string }>;
}) {
  const { key } = await searchParams;
  const statsKey = process.env.STATS_KEY;

  if (!statsKey || key !== statsKey) {
    return (
      <div style={wrap}>
        <h1>未授權</h1>
        <p>請在網址後面加上正確的 key，例如 /stats?key=你的密鑰</p>
      </div>
    );
  }

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return (
      <div style={wrap}>
        <h1>瀏覽統計</h1>
        <p>尚未設定資料庫（DATABASE_URL），統計還沒開始記錄。</p>
      </div>
    );
  }

  const sql = neon(databaseUrl);

  let total = 0;
  let today = 0;
  let byPage: PageCount[] = [];
  let recent: RecentView[] = [];

  try {
    await sql`
      CREATE TABLE IF NOT EXISTS page_views (
        id serial PRIMARY KEY,
        path text NOT NULL,
        referrer text NOT NULL DEFAULT '',
        user_agent text NOT NULL DEFAULT '',
        created_at timestamptz NOT NULL DEFAULT now()
      )
    `;
    const totalRows = await sql`SELECT count(*)::int AS count FROM page_views`;
    total = totalRows[0]?.count ?? 0;

    const todayRows = await sql`
      SELECT count(*)::int AS count FROM page_views
      WHERE (created_at AT TIME ZONE 'Asia/Taipei')::date
          = (now() AT TIME ZONE 'Asia/Taipei')::date
    `;
    today = todayRows[0]?.count ?? 0;

    byPage = (await sql`
      SELECT path, count(*)::int AS count
      FROM page_views
      GROUP BY path
      ORDER BY count DESC, path ASC
    `) as PageCount[];

    recent = (await sql`
      SELECT path, referrer, created_at
      FROM page_views
      ORDER BY created_at DESC
      LIMIT 50
    `) as RecentView[];
  } catch {
    return (
      <div style={wrap}>
        <h1>瀏覽統計</h1>
        <p>讀取資料庫失敗，請確認 DATABASE_URL 設定正確。</p>
      </div>
    );
  }

  return (
    <div style={wrap}>
      <h1>瀏覽統計</h1>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", margin: "24px 0" }}>
        <div style={card}>
          <div style={{ fontSize: 13, color: "#666" }}>總瀏覽</div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>{total}</div>
        </div>
        <div style={card}>
          <div style={{ fontSize: 13, color: "#666" }}>今日瀏覽（台北時間）</div>
          <div style={{ fontSize: 32, fontWeight: 700 }}>{today}</div>
        </div>
      </div>

      <h2>各頁面次數</h2>
      {byPage.length === 0 ? (
        <p>還沒有任何紀錄。</p>
      ) : (
        <table style={table}>
          <thead>
            <tr>
              <th style={cell}>頁面</th>
              <th style={cell}>次數</th>
            </tr>
          </thead>
          <tbody>
            {byPage.map((row) => (
              <tr key={row.path}>
                <td style={cell}>{row.path}</td>
                <td style={cell}>{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2 style={{ marginTop: 40 }}>最近 50 筆</h2>
      {recent.length === 0 ? (
        <p>還沒有任何紀錄。</p>
      ) : (
        <table style={table}>
          <thead>
            <tr>
              <th style={cell}>時間（台北）</th>
              <th style={cell}>頁面</th>
              <th style={cell}>來源</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((row, i) => (
              <tr key={i}>
                <td style={{ ...cell, whiteSpace: "nowrap" }}>
                  {formatTaipei(row.created_at)}
                </td>
                <td style={cell}>{row.path}</td>
                <td style={cell}>{row.referrer || "（直接開啟／無來源）"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
