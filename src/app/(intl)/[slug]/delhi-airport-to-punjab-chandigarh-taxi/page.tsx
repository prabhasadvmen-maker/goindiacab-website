import { EnAuClusterPage, enAuClusterMetadata } from "@/src/components/enAu/EnAuClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-au" }]
}

export const metadata = enAuClusterMetadata("delhi-airport-to-punjab-chandigarh-taxi")

export default function Page() {
  return <EnAuClusterPage slug="delhi-airport-to-punjab-chandigarh-taxi" />
}
