import { EnNzClusterPage, enNzClusterMetadata } from "@/src/components/enNz/EnNzClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-nz" }] }
export const metadata = enNzClusterMetadata("delhi-to-punjab-taxi-from-new-zealand")
export default function Page() { return <EnNzClusterPage slug="delhi-to-punjab-taxi-from-new-zealand" /> }
