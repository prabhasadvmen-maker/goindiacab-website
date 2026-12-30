import { EnAeClusterPage, enAeClusterMetadata } from "@/src/components/enAe/EnAeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ae" }] }
export const metadata = enAeClusterMetadata("ajmer-sharif-from-dubai")
export default function Page() { return <EnAeClusterPage slug="ajmer-sharif-from-dubai" /> }
