import { PtBrClusterPage, ptBrClusterMetadata } from "@/src/components/ptBr/PtBrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "pt-br" }] }
export const metadata = ptBrClusterMetadata("viagem-india-preco-roteiro")
export default function Page() { return <PtBrClusterPage slug="viagem-india-preco-roteiro" /> }
