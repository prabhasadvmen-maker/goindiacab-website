import { EnNpClusterPage, enNpClusterMetadata } from "@/src/components/enNp/EnNpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-np" }] }
export const metadata = enNpClusterMetadata("char-dham-yatra-from-nepal")
export default function Page() { return <EnNpClusterPage slug="char-dham-yatra-from-nepal" /> }
