import { DeDeClusterPage, deDeClusterMetadata } from "@/src/components/deDe/DeDeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "de-de" }] }
export const metadata = deDeClusterMetadata("rishikesh-reise-ab-delhi")
export default function Page() { return <DeDeClusterPage slug="rishikesh-reise-ab-delhi" /> }
