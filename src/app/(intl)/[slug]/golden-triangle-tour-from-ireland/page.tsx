import { EnIeClusterPage, enIeClusterMetadata } from "@/src/components/enIe/EnIeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ie" }] }
export const metadata = enIeClusterMetadata("golden-triangle-tour-from-ireland")
export default function Page() { return <EnIeClusterPage slug="golden-triangle-tour-from-ireland" /> }
