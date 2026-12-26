import { EnAuClusterPage, enAuClusterMetadata } from "@/src/components/enAu/EnAuClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-au" }]
}

export const metadata = enAuClusterMetadata("golden-triangle-tour-from-australia")

export default function Page() {
  return <EnAuClusterPage slug="golden-triangle-tour-from-australia" />
}
