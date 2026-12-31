import { SvSeClusterPage, svSeClusterMetadata } from "@/src/components/svSe/SvSeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "sv-se" }] }
export const metadata = svSeClusterMetadata("gruppresa-indien-minibuss")
export default function Page() { return <SvSeClusterPage slug="gruppresa-indien-minibuss" /> }
