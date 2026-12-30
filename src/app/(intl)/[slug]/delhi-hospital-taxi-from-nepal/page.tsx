import { EnNpClusterPage, enNpClusterMetadata } from "@/src/components/enNp/EnNpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-np" }] }
export const metadata = enNpClusterMetadata("delhi-hospital-taxi-from-nepal")
export default function Page() { return <EnNpClusterPage slug="delhi-hospital-taxi-from-nepal" /> }
