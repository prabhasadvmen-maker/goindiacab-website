import { FrMuClusterPage, frMuClusterMetadata } from "@/src/components/frMu/FrMuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "fr-mu" }] }
export const metadata = frMuClusterMetadata("voyage-varanasi-en-voiture")
export default function Page() { return <FrMuClusterPage slug="voyage-varanasi-en-voiture" /> }
