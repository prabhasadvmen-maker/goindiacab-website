import { ThClusterPage, thClusterMetadata } from "@/src/components/thTh/ThClusterPage"

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: "th-th" }]
}

export const metadata = thClusterMetadata("buddhist-pilgrimage-from-thailand")

export default function Page() {
  return <ThClusterPage slug="buddhist-pilgrimage-from-thailand" />
}
