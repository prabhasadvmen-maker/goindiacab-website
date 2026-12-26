import { NlNlClusterPage, nlNlClusterMetadata } from "@/src/components/nlNl/NlNlClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "nl-nl" }] }
export const metadata = nlNlClusterMetadata("visum-india")
export default function Page() { return <NlNlClusterPage slug="visum-india" /> }
