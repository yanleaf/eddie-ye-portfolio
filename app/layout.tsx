import type { Metadata } from "next";
import Link from "next/link";
import TrackView from "./track-view";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://eddie-ye-portfolio.vercel.app"),
  title: "Eddie Ye 葉宗諺｜資深 UI/UX 產品設計師",
  description:
    "十五年以上 UI/UX 經驗，HTC 九年九個月。App、Web、營運後台與 Design System——把複雜的系統，做成好懂的產品。",
  openGraph: {
    title: "Eddie Ye 葉宗諺｜資深 UI/UX 產品設計師",
    description:
      "把複雜的系統，做成好懂的產品。十五年以上 UI/UX 經驗，HTC 九年九個月。",
    type: "website",
    locale: "zh_TW",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eddie Ye 葉宗諺｜資深 UI/UX 產品設計師",
    description:
      "把複雜的系統，做成好懂的產品。十五年以上 UI/UX 經驗，HTC 九年九個月。",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body>
        <TrackView />
        <header className="site-header">
          <Link href="/" className="brand">
            Eddie Ye <span>葉宗諺</span>
          </Link>
          <nav className="site-nav" aria-label="主選單">
            <a href="/#work"><span className="nav-en">Work</span>案例</a>
            <a href="/#skills"><span className="nav-en">Skills</span>技能</a>
            <a href="/#experience"><span className="nav-en">Experience</span>經歷</a>
            <a href="/#about"><span className="nav-en">About</span>關於我</a>
          </nav>
          <p className="header-meta">Xizhi, Taiwan</p>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p className="footer-eyebrow">Open for senior UI/UX &amp; product design roles</p>
          <a className="footer-cta footer-mail" href="mailto:designyan8@gmail.com">Let’s work together</a>
          <p className="footer-email"><a href="mailto:designyan8@gmail.com">designyan8@gmail.com</a></p>
          <p className="footer-cta-zh">產品流程複雜、狀態很多？我們應該聊聊。</p>
          <div className="footer-row">
            <span>© 2026 Eddie Ye 葉宗諺</span>
            <span>科技的意義，就是改善人類的不方便。</span>
            <a href="/#work">Back to work ↑</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
