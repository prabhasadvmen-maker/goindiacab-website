import { EnCaClusterPage, enCaClusterMetadata } from "@/src/components/enCa/EnCaClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "en-ca" }]
}

export const metadata = enCaClusterMetadata("golden-temple-amritsar-from-delhi")

export default function Page() {
  return <EnCaClusterPage slug="golden-temple-amritsar-from-delhi" />
}
