import { JaJpClusterPage, jaJpClusterMetadata } from "@/src/components/jaJp/JaJpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ja-jp" }] }
export const metadata = jaJpClusterMetadata("india-business-trip-from-japan")
export default function Page() { return <JaJpClusterPage slug="india-business-trip-from-japan" /> }
