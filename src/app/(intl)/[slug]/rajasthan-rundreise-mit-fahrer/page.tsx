import { DeDeClusterPage, deDeClusterMetadata } from "@/src/components/deDe/DeDeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "de-de" }] }
export const metadata = deDeClusterMetadata("rajasthan-rundreise-mit-fahrer")
export default function Page() { return <DeDeClusterPage slug="rajasthan-rundreise-mit-fahrer" /> }
