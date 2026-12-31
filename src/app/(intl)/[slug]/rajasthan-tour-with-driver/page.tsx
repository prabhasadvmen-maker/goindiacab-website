import { EnIeClusterPage, enIeClusterMetadata } from "@/src/components/enIe/EnIeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ie" }] }
export const metadata = enIeClusterMetadata("rajasthan-tour-with-driver")
export default function Page() { return <EnIeClusterPage slug="rajasthan-tour-with-driver" /> }
