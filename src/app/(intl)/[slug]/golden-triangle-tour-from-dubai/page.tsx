import { EnAeClusterPage, enAeClusterMetadata } from "@/src/components/enAe/EnAeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ae" }] }
export const metadata = enAeClusterMetadata("golden-triangle-tour-from-dubai")
export default function Page() { return <EnAeClusterPage slug="golden-triangle-tour-from-dubai" /> }
