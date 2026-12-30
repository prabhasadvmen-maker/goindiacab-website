import { JaJpClusterPage, jaJpClusterMetadata } from "@/src/components/jaJp/JaJpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ja-jp" }] }
export const metadata = jaJpClusterMetadata("india-visa-for-japanese")
export default function Page() { return <JaJpClusterPage slug="india-visa-for-japanese" /> }
