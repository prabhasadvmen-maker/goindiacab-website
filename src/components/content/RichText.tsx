import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowRight, Check } from "lucide-react"

// Renders doc copy: paragraphs split by blank lines, "• " bullets, **bold**,
// [text](/path) links, "Delhi → A → B" road routes and "chips: A | B" tag lists.
// Plain text gets one contextual internal link per target (first mention only).

export type Linker = { used: Set<string>; self: string; phrases: { re: RegExp; href: string }[] }

export const linkClass = "text-primary font-medium underline underline-offset-2 hover:text-primary-dark"
export const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/** Adds a link to the first unlinked mention of each target in a text run. */
function autoLink(text: string, linker: Linker, keyBase: string): ReactNode[] {
  let best: { index: number; length: number; href: string } | null = null
  for (const p of linker.phrases) {
    if (linker.used.has(p.href) || p.href === linker.self) continue
    const m = p.re.exec(text)
    if (m && (!best || m.index < best.index)) best = { index: m.index, length: m[0].length, href: p.href }
  }
  if (!best) return [text]
  linker.used.add(best.href)
  return [
    text.slice(0, best.index),
    <Link key={`${keyBase}-a`} href={best.href} className={linkClass}>{text.slice(best.index, best.index + best.length)}</Link>,
    ...autoLink(text.slice(best.index + best.length), linker, `${keyBase}-n`),
  ]
}

/** Renders **bold** and [text](href) from the doc, and auto-links the rest. */
function renderInline(text: string, linker: Linker, keyBase: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let i = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    out.push(...autoLink(text.slice(last, m.index), linker, `${keyBase}-${i}`))
    if (m[1] !== undefined) {
      out.push(<strong key={`${keyBase}-b${i}`} className="font-semibold text-gray-900">{m[1]}</strong>)
    } else {
      const [, , label, href] = m
      if (href.startsWith("tel:")) {
        out.push(<a key={`${keyBase}-l${i}`} href={href} className={linkClass}>{label}</a>)
      } else {
        linker.used.add(href)
        out.push(<Link key={`${keyBase}-l${i}`} href={href} className={linkClass}>{label}</Link>)
      }
    }
    last = m.index + m[0].length
    i++
  }
  out.push(...autoLink(text.slice(last), linker, `${keyBase}-end`))
  return out
}

/** "Delhi → A → B" as a visual stop list. */
function RoadChips({ road }: { road: string }) {
  const stops = road.split(/\s*→\s*/)
  return (
    <ol aria-label={`Road route: ${road}`} className="flex flex-wrap items-center gap-2 my-4">
      {stops.map((stop, i) => (
        <li key={i} className="flex items-center gap-2">
          <span className={`px-3 py-1.5 rounded-full text-sm font-medium border ${i === 0 || i === stops.length - 1 ? "bg-primary text-white border-primary" : "bg-white text-gray-700 border-gray-200"}`}>{stop}</span>
          {i < stops.length - 1 && <ArrowRight className="w-4 h-4 text-gray-400" aria-hidden />}
        </li>
      ))}
    </ol>
  )
}

export function RichText({ content, linker, keyBase, numbered = false }: { content: string; linker: Linker; keyBase: string; numbered?: boolean }) {
  return (
    <>
      {content.split(/\n{2,}/).map((block, bi) => {
        const lines = block.split("\n").filter((l) => l.trim())
        if (lines.length === 1 && lines[0].startsWith("chips: ")) {
          return (
            <ul key={bi} className="flex flex-wrap gap-2 my-4">
              {lines[0].slice(7).split(/\s*\|\s*/).map((t) => (
                <li key={t} className="px-3 py-1.5 rounded-full text-sm font-medium bg-primary-50 text-primary border border-primary-100">{t}</li>
              ))}
            </ul>
          )
        }
        const bullets = lines.filter((l) => l.startsWith("• "))
        if (bullets.length && bullets.length === lines.length) {
          return (
            <ul key={bi} className="space-y-2 my-4">
              {bullets.map((l, li) => (
                <li key={li} className="flex items-start gap-2 text-gray-600 leading-relaxed">
                  {numbered ? (
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white mt-0.5" aria-hidden>{li + 1}</span>
                  ) : (
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                  )}
                  <span>{renderInline(l.slice(2), linker, `${keyBase}-${bi}-${li}`)}</span>
                </li>
              ))}
            </ul>
          )
        }
        return lines.map((l, li) =>
          /^Delhi\s*→/.test(l) ? (
            <RoadChips key={`${bi}-${li}`} road={l} />
          ) : (
            <p key={`${bi}-${li}`} className="text-gray-600 leading-relaxed mb-4">
              {renderInline(l.replace(/^• /, ""), linker, `${keyBase}-${bi}-${li}`)}
            </p>
          ),
        )
      })}
    </>
  )
}
