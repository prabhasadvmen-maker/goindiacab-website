import { EnHkClusterPage, enHkClusterMetadata } from "@/src/components/enHk/EnHkClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-hk" }]
}
export const metadata = enHkClusterMetadata("taj-mahal-tour-by-cab")

export default function Page() {
  return <EnHkClusterPage slug="taj-mahal-tour-by-cab" />
}
