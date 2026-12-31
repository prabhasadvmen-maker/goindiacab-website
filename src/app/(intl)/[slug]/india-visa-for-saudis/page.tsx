import { SaClusterPage, saClusterMetadata } from "@/src/components/arSa/SaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ar-sa" }] }
export const metadata = saClusterMetadata("india-visa-for-saudis")
export default function Page() { return <SaClusterPage slug="india-visa-for-saudis" /> }
