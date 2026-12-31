import { SaClusterPage, saClusterMetadata } from "@/src/components/arSa/SaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ar-sa" }] }
export const metadata = saClusterMetadata("delhi-to-kashmir-cab")
export default function Page() { return <SaClusterPage slug="delhi-to-kashmir-cab" /> }
