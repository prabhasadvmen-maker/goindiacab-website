import { EnAeClusterPage, enAeClusterMetadata } from "@/src/components/enAe/EnAeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ae" }] }
export const metadata = enAeClusterMetadata("delhi-airport-taxi-from-dubai")
export default function Page() { return <EnAeClusterPage slug="delhi-airport-taxi-from-dubai" /> }
