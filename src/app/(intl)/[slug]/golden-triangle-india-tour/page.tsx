import { EnZaClusterPage, enZaClusterMetadata } from "@/src/components/enZa/EnZaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-za" }] }
export const metadata = enZaClusterMetadata("golden-triangle-india-tour")
export default function Page() { return <EnZaClusterPage slug="golden-triangle-india-tour" /> }
