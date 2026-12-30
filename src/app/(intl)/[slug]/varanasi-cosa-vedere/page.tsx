import { ItItClusterPage, itItClusterMetadata } from "@/src/components/itIt/ItItClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "it-it" }]
}

export const metadata = itItClusterMetadata("varanasi-cosa-vedere")

export default function Page() {
  return <ItItClusterPage slug="varanasi-cosa-vedere" />
}
