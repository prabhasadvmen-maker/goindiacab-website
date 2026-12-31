import { EnIeClusterPage, enIeClusterMetadata } from "@/src/components/enIe/EnIeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ie" }] }
export const metadata = enIeClusterMetadata("india-visa-from-ireland")
export default function Page() { return <EnIeClusterPage slug="india-visa-from-ireland" /> }
