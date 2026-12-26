import { EnAuClusterPage, enAuClusterMetadata } from "@/src/components/enAu/EnAuClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-au" }]
}

export const metadata = enAuClusterMetadata("india-visa-for-australians")

export default function Page() {
  return <EnAuClusterPage slug="india-visa-for-australians" />
}
