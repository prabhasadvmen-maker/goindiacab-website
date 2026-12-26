"use client";

import type { ReactNode } from "react";

/** Scrolls to an element without adding "#..." to the address bar. */
export function ScrollButton({ target, className, children }: { target: string; className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className={`cursor-pointer text-left ${className ?? ""}`}
      onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth" })}
    >
      {children}
    </button>
  );
}
