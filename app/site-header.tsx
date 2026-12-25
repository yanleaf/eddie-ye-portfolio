'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        Eddie Ye <span>葉宗諺</span>
      </Link>
      <button
        className="nav-toggle"
        aria-label={open ? '關閉選單' : '開啟選單'}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span /><span /><span />
      </button>
      <nav className={`site-nav${open ? ' open' : ''}`} aria-label="主選單">
        <a href="/#work" onClick={() => setOpen(false)}><span className="nav-en">Work</span>案例</a>
        <a href="/#skills" onClick={() => setOpen(false)}><span className="nav-en">Skills</span>技能</a>
        <a href="/#experience" onClick={() => setOpen(false)}><span className="nav-en">Experience</span>經歷</a>
        <a href="/#about" onClick={() => setOpen(false)}><span className="nav-en">About</span>關於我</a>
      </nav>
      <p className="header-meta">Xizhi, Taiwan</p>
    </header>
  );
}
