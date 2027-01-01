import { EnZaClusterPage, enZaClusterMetadata } from "@/src/components/enZa/EnZaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-za" }] }
export const metadata = enZaClusterMetadata("india-tours-from-south-africa")
export default function Page() { return <EnZaClusterPage slug="india-tours-from-south-africa" /> }
