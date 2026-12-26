import { EnCaClusterPage, enCaClusterMetadata } from "@/src/components/enCa/EnCaClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-ca" }]
}

export const metadata = enCaClusterMetadata("delhi-airport-taxi-from-canada")

export default function Page() {
  return <EnCaClusterPage slug="delhi-airport-taxi-from-canada" />
}
