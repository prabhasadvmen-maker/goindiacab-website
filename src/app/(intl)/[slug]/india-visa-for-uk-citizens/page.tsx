import { EnGbClusterPage, enGbClusterMetadata } from "@/src/components/enGb/EnGbClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-gb" }]
}

export const metadata = enGbClusterMetadata("india-visa-for-uk-citizens")

export default function Page() {
  return <EnGbClusterPage slug="india-visa-for-uk-citizens" />
}
