import { EnGbClusterPage, enGbClusterMetadata } from "@/src/components/enGb/EnGbClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-gb" }]
}

export const metadata = enGbClusterMetadata("delhi-airport-taxi-from-uk")

export default function Page() {
  return <EnGbClusterPage slug="delhi-airport-taxi-from-uk" />
}
