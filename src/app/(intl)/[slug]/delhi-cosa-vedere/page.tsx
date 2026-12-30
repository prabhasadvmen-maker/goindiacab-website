import { ItItClusterPage, itItClusterMetadata } from "@/src/components/itIt/ItItClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "it-it" }]
}

export const metadata = itItClusterMetadata("delhi-cosa-vedere")

export default function Page() {
  return <ItItClusterPage slug="delhi-cosa-vedere" />
}
