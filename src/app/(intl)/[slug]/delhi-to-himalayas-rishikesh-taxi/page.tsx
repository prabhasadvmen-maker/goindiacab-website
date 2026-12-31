import { EnIeClusterPage, enIeClusterMetadata } from "@/src/components/enIe/EnIeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ie" }] }
export const metadata = enIeClusterMetadata("delhi-to-himalayas-rishikesh-taxi")
export default function Page() { return <EnIeClusterPage slug="delhi-to-himalayas-rishikesh-taxi" /> }
