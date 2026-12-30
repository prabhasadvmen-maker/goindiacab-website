import { EnNpClusterPage, enNpClusterMetadata } from "@/src/components/enNp/EnNpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-np" }] }
export const metadata = enNpClusterMetadata("sunauli-to-gorakhpur-taxi")
export default function Page() { return <EnNpClusterPage slug="sunauli-to-gorakhpur-taxi" /> }
