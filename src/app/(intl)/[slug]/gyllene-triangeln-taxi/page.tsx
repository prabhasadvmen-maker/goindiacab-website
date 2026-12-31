import { SvSeClusterPage, svSeClusterMetadata } from "@/src/components/svSe/SvSeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "sv-se" }] }
export const metadata = svSeClusterMetadata("gyllene-triangeln-taxi")
export default function Page() { return <SvSeClusterPage slug="gyllene-triangeln-taxi" /> }
