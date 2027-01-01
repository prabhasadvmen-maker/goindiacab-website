import { PtBrClusterPage, ptBrClusterMetadata } from "@/src/components/ptBr/PtBrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "pt-br" }] }
export const metadata = ptBrClusterMetadata("cab-vrindavan-hare-krishna")
export default function Page() { return <PtBrClusterPage slug="cab-vrindavan-hare-krishna" /> }
