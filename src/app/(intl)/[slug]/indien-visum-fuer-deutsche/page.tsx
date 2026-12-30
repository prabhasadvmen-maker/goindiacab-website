import { DeDeClusterPage, deDeClusterMetadata } from "@/src/components/deDe/DeDeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "de-de" }] }
export const metadata = deDeClusterMetadata("indien-visum-fuer-deutsche")
export default function Page() { return <DeDeClusterPage slug="indien-visum-fuer-deutsche" /> }
