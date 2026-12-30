import { EnMyClusterPage, enMyClusterMetadata } from "@/src/components/enMy/EnMyClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-my" }] }
export const metadata = enMyClusterMetadata("india-visa-for-malaysians")
export default function Page() { return <EnMyClusterPage slug="india-visa-for-malaysians" /> }
