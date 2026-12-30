import { EnNpClusterPage, enNpClusterMetadata } from "@/src/components/enNp/EnNpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-np" }] }
export const metadata = enNpClusterMetadata("taj-mahal-agra-from-nepal")
export default function Page() { return <EnNpClusterPage slug="taj-mahal-agra-from-nepal" /> }
