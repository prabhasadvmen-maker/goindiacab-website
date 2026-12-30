import { JaJpClusterPage, jaJpClusterMetadata } from "@/src/components/jaJp/JaJpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ja-jp" }] }
export const metadata = jaJpClusterMetadata("golden-triangle-tour-from-japan")
export default function Page() { return <JaJpClusterPage slug="golden-triangle-tour-from-japan" /> }
