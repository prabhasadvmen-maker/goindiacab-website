import { JaJpClusterPage, jaJpClusterMetadata } from "@/src/components/jaJp/JaJpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ja-jp" }] }
export const metadata = jaJpClusterMetadata("taj-mahal-tour-from-japan")
export default function Page() { return <JaJpClusterPage slug="taj-mahal-tour-from-japan" /> }
