import { ItItClusterPage, itItClusterMetadata } from "@/src/components/itIt/ItItClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "it-it" }]
}

export const metadata = itItClusterMetadata("quando-andare-in-india")

export default function Page() {
  return <ItItClusterPage slug="quando-andare-in-india" />
}
