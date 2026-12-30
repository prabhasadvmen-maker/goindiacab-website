import { JaJpClusterPage, jaJpClusterMetadata } from "@/src/components/jaJp/JaJpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ja-jp" }] }
export const metadata = jaJpClusterMetadata("delhi-airport-sightseeing-from-japan")
export default function Page() { return <JaJpClusterPage slug="delhi-airport-sightseeing-from-japan" /> }
