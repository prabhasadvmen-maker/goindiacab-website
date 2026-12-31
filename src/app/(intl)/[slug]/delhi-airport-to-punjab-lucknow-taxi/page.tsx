import { EnSaClusterPage, enSaClusterMetadata } from "@/src/components/enSa/EnSaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-sa" }] }
export const metadata = enSaClusterMetadata("delhi-airport-to-punjab-lucknow-taxi")
export default function Page() { return <EnSaClusterPage slug="delhi-airport-to-punjab-lucknow-taxi" /> }
