import { PtBrClusterPage, ptBrClusterMetadata } from "@/src/components/ptBr/PtBrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "pt-br" }] }
export const metadata = ptBrClusterMetadata("cab-van-grupo-india")
export default function Page() { return <PtBrClusterPage slug="cab-van-grupo-india" /> }
