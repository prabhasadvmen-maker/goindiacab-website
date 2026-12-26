import { EnGbClusterPage, enGbClusterMetadata } from "@/src/components/enGb/EnGbClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-gb" }]
}

export const metadata = enGbClusterMetadata("delhi-taxi-service-for-uk-visitors")

export default function Page() {
  return <EnGbClusterPage slug="delhi-taxi-service-for-uk-visitors" />
}
