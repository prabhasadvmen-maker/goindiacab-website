import { DeDeClusterPage, deDeClusterMetadata } from "@/src/components/deDe/DeDeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "de-de" }] }
export const metadata = deDeClusterMetadata("flughafen-delhi-taxi")
export default function Page() { return <DeDeClusterPage slug="flughafen-delhi-taxi" /> }
