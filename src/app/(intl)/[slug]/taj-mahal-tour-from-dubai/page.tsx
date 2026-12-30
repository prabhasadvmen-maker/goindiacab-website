import { EnAeClusterPage, enAeClusterMetadata } from "@/src/components/enAe/EnAeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ae" }] }
export const metadata = enAeClusterMetadata("taj-mahal-tour-from-dubai")
export default function Page() { return <EnAeClusterPage slug="taj-mahal-tour-from-dubai" /> }
