import { EnNzClusterPage, enNzClusterMetadata } from "@/src/components/enNz/EnNzClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-nz" }] }
export const metadata = enNzClusterMetadata("india-visa-for-new-zealanders")
export default function Page() { return <EnNzClusterPage slug="india-visa-for-new-zealanders" /> }
