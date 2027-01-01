import { PtBrClusterPage, ptBrClusterMetadata } from "@/src/components/ptBr/PtBrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "pt-br" }] }
export const metadata = ptBrClusterMetadata("visto-india-cab-aeroporto")
export default function Page() { return <PtBrClusterPage slug="visto-india-cab-aeroporto" /> }
