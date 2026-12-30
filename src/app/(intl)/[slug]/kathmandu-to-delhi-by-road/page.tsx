import { EnNpClusterPage, enNpClusterMetadata } from "@/src/components/enNp/EnNpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-np" }] }
export const metadata = enNpClusterMetadata("kathmandu-to-delhi-by-road")
export default function Page() { return <EnNpClusterPage slug="kathmandu-to-delhi-by-road" /> }
