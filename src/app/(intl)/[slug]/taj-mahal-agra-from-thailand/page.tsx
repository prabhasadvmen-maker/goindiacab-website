import { ThClusterPage, thClusterMetadata } from "@/src/components/thTh/ThClusterPage"

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: "th-th" }]
}

export const metadata = thClusterMetadata("taj-mahal-agra-from-thailand")

export default function Page() {
  return <ThClusterPage slug="taj-mahal-agra-from-thailand" />
}
