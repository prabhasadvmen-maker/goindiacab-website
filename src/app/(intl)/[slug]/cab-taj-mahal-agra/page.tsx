import { PtBrClusterPage, ptBrClusterMetadata } from "@/src/components/ptBr/PtBrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "pt-br" }] }
export const metadata = ptBrClusterMetadata("cab-taj-mahal-agra")
export default function Page() { return <PtBrClusterPage slug="cab-taj-mahal-agra" /> }
