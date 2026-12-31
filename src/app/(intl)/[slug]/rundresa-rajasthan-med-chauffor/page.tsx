import { SvSeClusterPage, svSeClusterMetadata } from "@/src/components/svSe/SvSeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "sv-se" }] }
export const metadata = svSeClusterMetadata("rundresa-rajasthan-med-chauffor")
export default function Page() { return <SvSeClusterPage slug="rundresa-rajasthan-med-chauffor" /> }
