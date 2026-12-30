import { ItItClusterPage, itItClusterMetadata } from "@/src/components/itIt/ItItClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "it-it" }]
}

export const metadata = itItClusterMetadata("viaggi-di-gruppo-india")

export default function Page() {
  return <ItItClusterPage slug="viaggi-di-gruppo-india" />
}
