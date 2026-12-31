import { SaClusterPage, saClusterMetadata } from "@/src/components/arSa/SaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ar-sa" }] }
export const metadata = saClusterMetadata("delhi-sightseeing-taxi")
export default function Page() { return <SaClusterPage slug="delhi-sightseeing-taxi" /> }
