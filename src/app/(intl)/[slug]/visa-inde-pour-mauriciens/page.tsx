import { FrMuClusterPage, frMuClusterMetadata } from "@/src/components/frMu/FrMuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "fr-mu" }] }
export const metadata = frMuClusterMetadata("visa-inde-pour-mauriciens")
export default function Page() { return <FrMuClusterPage slug="visa-inde-pour-mauriciens" /> }
