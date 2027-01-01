import { EnZaClusterPage, enZaClusterMetadata } from "@/src/components/enZa/EnZaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-za" }] }
export const metadata = enZaClusterMetadata("india-group-tours-minibus-hire")
export default function Page() { return <EnZaClusterPage slug="india-group-tours-minibus-hire" /> }
