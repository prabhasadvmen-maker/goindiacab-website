import { EnGbClusterPage, enGbClusterMetadata } from "@/src/components/enGb/EnGbClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-gb" }]
}

export const metadata = enGbClusterMetadata("golden-triangle-tour-from-uk")

export default function Page() {
  return <EnGbClusterPage slug="golden-triangle-tour-from-uk" />
}
