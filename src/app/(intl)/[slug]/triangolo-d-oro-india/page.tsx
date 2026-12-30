import { ItItClusterPage, itItClusterMetadata } from "@/src/components/itIt/ItItClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "it-it" }]
}

export const metadata = itItClusterMetadata("triangolo-d-oro-india")

export default function Page() {
  return <ItItClusterPage slug="triangolo-d-oro-india" />
}
