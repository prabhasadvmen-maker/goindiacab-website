import { EnHkClusterPage, enHkClusterMetadata } from "@/src/components/enHk/EnHkClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-hk" }]
}
export const metadata = enHkClusterMetadata("delhi-airport-cab-hong-kong-flights")

export default function Page() {
  return <EnHkClusterPage slug="delhi-airport-cab-hong-kong-flights" />
}
