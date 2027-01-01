import { EnZaClusterPage, enZaClusterMetadata } from "@/src/components/enZa/EnZaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-za" }] }
export const metadata = enZaClusterMetadata("delhi-airport-taxi-from-south-africa")
export default function Page() { return <EnZaClusterPage slug="delhi-airport-taxi-from-south-africa" /> }
