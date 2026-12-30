import { ThClusterPage, thClusterMetadata } from "@/src/components/thTh/ThClusterPage"

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: "th-th" }]
}

export const metadata = thClusterMetadata("india-visa-for-thai")

export default function Page() {
  return <ThClusterPage slug="india-visa-for-thai" />
}
