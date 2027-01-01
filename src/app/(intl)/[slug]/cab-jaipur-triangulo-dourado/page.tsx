import { PtBrClusterPage, ptBrClusterMetadata } from "@/src/components/ptBr/PtBrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "pt-br" }] }
export const metadata = ptBrClusterMetadata("cab-jaipur-triangulo-dourado")
export default function Page() { return <PtBrClusterPage slug="cab-jaipur-triangulo-dourado" /> }
