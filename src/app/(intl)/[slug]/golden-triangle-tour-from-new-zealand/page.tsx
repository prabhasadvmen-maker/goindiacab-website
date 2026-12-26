import { EnNzClusterPage, enNzClusterMetadata } from "@/src/components/enNz/EnNzClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-nz" }] }
export const metadata = enNzClusterMetadata("golden-triangle-tour-from-new-zealand")
export default function Page() { return <EnNzClusterPage slug="golden-triangle-tour-from-new-zealand" /> }
