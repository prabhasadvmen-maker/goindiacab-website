import { EnIeClusterPage, enIeClusterMetadata } from "@/src/components/enIe/EnIeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ie" }] }
export const metadata = enIeClusterMetadata("india-group-tour-minibus-hire")
export default function Page() { return <EnIeClusterPage slug="india-group-tour-minibus-hire" /> }
