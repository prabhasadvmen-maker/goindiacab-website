import { EnHkClusterPage, enHkClusterMetadata } from "@/src/components/enHk/EnHkClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-hk" }]
}
export const metadata = enHkClusterMetadata("india-visa-hong-kong-cab")

export default function Page() {
  return <EnHkClusterPage slug="india-visa-hong-kong-cab" />
}
