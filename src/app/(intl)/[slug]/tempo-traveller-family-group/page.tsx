import { SaClusterPage, saClusterMetadata } from "@/src/components/arSa/SaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ar-sa" }] }
export const metadata = saClusterMetadata("tempo-traveller-family-group")
export default function Page() { return <SaClusterPage slug="tempo-traveller-family-group" /> }
