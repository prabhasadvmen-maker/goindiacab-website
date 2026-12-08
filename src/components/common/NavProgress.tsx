"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Thin top progress bar shown while moving between pages. It replaces the old
 * full-screen "Loading…" overlay: the current page stays visible and usable
 * until the next one is ready, so navigation feels smooth instead of flashing.
 */
export function NavProgress() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0); // 0 = hidden
  const timers = useRef<number[]>([]);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  // Finish the bar once the new route has rendered.
  useEffect(() => {
    clear();
    timers.current.push(
      window.setTimeout(() => setProgress((p) => (p > 0 ? 100 : 0)), 0),
      window.setTimeout(() => setProgress(0), 250),
    );
    return clear;
  }, [pathname]);

  // Start the bar on clicks that lead to another page of this site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(tel|mailto|sms|whatsapp):/i.test(href)) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      clear();
      setProgress(15);
      // Creep towards 90% until the page arrives.
      [[150, 45], [500, 70], [1200, 85], [2500, 90]].forEach(([ms, v]) => {
        timers.current.push(window.setTimeout(() => setProgress((p) => (p > 0 && p < v ? v : p)), ms));
      });
      // Safety net in case navigation is cancelled.
      timers.current.push(window.setTimeout(() => setProgress(0), 10000));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px]"
      style={{ opacity: progress > 0 && progress < 100 ? 1 : 0, transition: "opacity 200ms ease" }}
    >
      <div
        className="h-full bg-primary motion-safe:transition-[width] motion-safe:duration-300 motion-safe:ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
