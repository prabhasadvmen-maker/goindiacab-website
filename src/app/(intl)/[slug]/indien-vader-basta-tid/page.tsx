import { SvSeClusterPage, svSeClusterMetadata } from "@/src/components/svSe/SvSeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "sv-se" }] }
export const metadata = svSeClusterMetadata("indien-vader-basta-tid")
export default function Page() { return <SvSeClusterPage slug="indien-vader-basta-tid" /> }
