import { EnIeClusterPage, enIeClusterMetadata } from "@/src/components/enIe/EnIeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ie" }] }
export const metadata = enIeClusterMetadata("delhi-to-punjab-taxi-from-ireland")
export default function Page() { return <EnIeClusterPage slug="delhi-to-punjab-taxi-from-ireland" /> }
