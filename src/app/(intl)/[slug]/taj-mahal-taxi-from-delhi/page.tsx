import { EnZaClusterPage, enZaClusterMetadata } from "@/src/components/enZa/EnZaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-za" }] }
export const metadata = enZaClusterMetadata("taj-mahal-taxi-from-delhi")
export default function Page() { return <EnZaClusterPage slug="taj-mahal-taxi-from-delhi" /> }
