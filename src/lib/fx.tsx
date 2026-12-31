// Approximate USD and Euro figures shown beside rupee prices on the international pages.
// Rupees stay the billing currency. To refresh the rates, change the three values below.
export const FX = { usd: 92.9, eur: 99.35, date: "2026-12-25" } // rupees per 1 US dollar / 1 euro

// ₹2,000 · ₹12 · ₹5.060 (es) · ₹5 060 (uk)
const RUPEES = /₹\s?(\d+(?:[.,\s]\d{2,3})*)/g

const money = (n: number) => (n < 10 ? n.toFixed(2) : Math.round(n).toLocaleString("en-US"))

export const hasRupees = (text: string) => text.search(RUPEES) !== -1

/** The dollar and euro lines under a table cell; nothing when the cell has no rupee amount, no euro line when the cell already gives euro. */
export function FxAmount({ text, className = "text-gray-500" }: { text: string; className?: string }) {
  const amounts = [...text.matchAll(RUPEES)].map((m) => Number(m[1].replace(/\D/g, "")))
  if (!amounts.length) return null
  return (
    <span className={`block text-xs font-normal ${className}`}>
      <bdi dir="ltr" className="block">≈ {amounts.map((n) => `US$${money(n / FX.usd)}`).join(" / ")}</bdi>
      {!text.includes("€") && <bdi dir="ltr" className="block">≈ {amounts.map((n) => `€${money(n / FX.eur)}`).join(" / ")}</bdi>}
    </span>
  )
}

/** The rate used, in symbols only so it reads the same in every language. */
export function FxNote() {
  return (
    <p className="text-xs text-gray-500 mt-1.5">
      <bdi dir="ltr">≈ US$1 = ₹{FX.usd.toFixed(2)} · €1 = ₹{FX.eur.toFixed(2)} ({FX.date})</bdi>
    </p>
  )
}
