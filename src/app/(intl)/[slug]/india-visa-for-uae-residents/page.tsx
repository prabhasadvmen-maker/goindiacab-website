import { EnAeClusterPage, enAeClusterMetadata } from "@/src/components/enAe/EnAeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ae" }] }
export const metadata = enAeClusterMetadata("india-visa-for-uae-residents")
export default function Page() { return <EnAeClusterPage slug="india-visa-for-uae-residents" /> }
