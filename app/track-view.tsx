"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function TrackView() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/stats") || pathname.startsWith("/api")) {
      return;
    }
    // 同一次造訪同一頁只記一次，避免重新整理灌水；不同頁各記一筆
    const key = `pv:${pathname}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // sessionStorage 不可用時照常送出
    }

    const payload = JSON.stringify({
      path: pathname,
      referrer: document.referrer || "",
    });

    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      if (navigator.sendBeacon("/api/track", blob)) return;
    }
    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  return null;
}
