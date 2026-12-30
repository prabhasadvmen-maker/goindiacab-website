import { EnAeClusterPage, enAeClusterMetadata } from "@/src/components/enAe/EnAeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ae" }] }
export const metadata = enAeClusterMetadata("places-to-visit-in-delhi")
export default function Page() { return <EnAeClusterPage slug="places-to-visit-in-delhi" /> }
