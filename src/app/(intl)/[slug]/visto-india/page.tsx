import { ItItClusterPage, itItClusterMetadata } from "@/src/components/itIt/ItItClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "it-it" }]
}

export const metadata = itItClusterMetadata("visto-india")

export default function Page() {
  return <ItItClusterPage slug="visto-india" />
}
