import { EnCaClusterPage, enCaClusterMetadata } from "@/src/components/enCa/EnCaClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-ca" }]
}

export const metadata = enCaClusterMetadata("india-visa-for-canadians")

export default function Page() {
  return <EnCaClusterPage slug="india-visa-for-canadians" />
}
