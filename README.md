# Eddie Ye 葉宗諺 — 作品集網站

Next.js（App Router）+ TypeScript + Node.js。排版參考 ulrychkristian.cz 的編輯式大字排版與留白，內容與配色為自己的。

## 在本機跑起來（Windows）

開啟 PowerShell 或 VS Code 終端機：

```powershell
cd D:\APP\CV
npm install
npm run dev
```

然後瀏覽器開 http://localhost:3000

正式版建置：

```powershell
npm run build
npm run start
```

## 改文字、換圖片（目前）

所有內容都在 **`content/portfolio.json`**：

- `profile`：姓名、標題、首頁介紹、哲學、關於我
- `projects`：每個案例的標題、摘要、標籤、挑戰／角色／過程／成果
- `services`、`experience`、`stats`：專長、經歷、數字

圖片放在 **`public/images/`**，JSON 裡用 `/images/檔名.jpg` 引用。換圖就是把新圖丟進去、改 JSON 路徑。

聯絡信箱還沒填：`profile.contactEmail` 目前是空字串，填上後可以再把頁尾 CTA 接成 mailto。

## 之後接後台（已預留）

架構已經把「內容」和「頁面」分開，之後做後台不用重寫頁面：

- `lib/content.ts` 是唯一的資料入口。頁面只呼叫 `getPortfolioContent()`。
- `app/api/content/route.ts` 已有 `GET /api/content`，目前回傳 JSON 內容。
- 之後二選一：
  1. **自己做後台**：Next.js API Routes + Prisma + SQLite（本機）或 Postgres（上線），
     加一個 `/admin` 頁面登入後編輯文字、上傳圖片（存 `public/uploads/` 或雲端儲存）。
  2. **用現成 CMS**：Payload CMS / Sanity / Strapi，後台介面現成。
- 接好後，在 `.env.local` 設定 `CONTENT_API_URL`（範本見 `.env.example`），
  前端會自動改抓後台 API；API 掛掉時退回本機 JSON，網站不會開天窗。
- 後台圖片若放在外部網域，記得把網域加進 `next.config.ts` 的 `images.remotePatterns`。

## 專案結構

```
app/
  layout.tsx          全站頁首／頁尾
  page.tsx            首頁（Hero、案例、專長、經歷、關於我）
  work/[slug]/page.tsx  案例詳細頁（挑戰→角色→過程→成果）
  api/content/route.ts  內容 API（之後接後台的介面）
  globals.css         全部樣式（CSS 變數在最上面，改色改那裡）
content/portfolio.json  所有文字與圖片路徑
lib/content.ts          資料層（之後換 API 只改這支）
public/images/          圖片
```
