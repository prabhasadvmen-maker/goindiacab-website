"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

const RTL_LETTERS = /[\u0590-\u08FF\uFB1D-\uFEFC]/
const LETTERS = /\p{L}/u

/**
 * Arabic and Hebrew pages only. Edge and other browsers translate a page without marking <html> the way Chrome does,
 * so paragraphs turned left while lists and columns stayed right. When the main heading no longer holds
 * right-to-left letters, <html> gets "page-ltr" and globals.css turns the whole layout.
 */
export function TranslatedDirection() {
  const pathname = usePathname()
  useEffect(() => {
    const root = document.documentElement
    const h1 = document.querySelector("main h1")
    if (!h1) return
    const check = () => {
      const text = h1.textContent || ""
      root.classList.toggle("page-ltr", LETTERS.test(text) && !RTL_LETTERS.test(text))
    }
    check()
    const watcher = new MutationObserver(check)
    watcher.observe(h1, { childList: true, characterData: true, subtree: true })
    return () => {
      watcher.disconnect()
      root.classList.remove("page-ltr")
    }
  }, [pathname])
  return null
}
