import { SvSeClusterPage, svSeClusterMetadata } from "@/src/components/svSe/SvSeClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "sv-se" }] }
export const metadata = svSeClusterMetadata("taxi-delhi-till-taj-mahal")
export default function Page() { return <SvSeClusterPage slug="taxi-delhi-till-taj-mahal" /> }
