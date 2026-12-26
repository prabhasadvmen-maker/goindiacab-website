import { NlNlClusterPage, nlNlClusterMetadata } from "@/src/components/nlNl/NlNlClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "nl-nl" }] }
export const metadata = nlNlClusterMetadata("gouden-driehoek-india")
export default function Page() { return <NlNlClusterPage slug="gouden-driehoek-india" /> }
