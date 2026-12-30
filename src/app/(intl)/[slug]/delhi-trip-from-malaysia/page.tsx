import { EnMyClusterPage, enMyClusterMetadata } from "@/src/components/enMy/EnMyClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-my" }] }
export const metadata = enMyClusterMetadata("delhi-trip-from-malaysia")
export default function Page() { return <EnMyClusterPage slug="delhi-trip-from-malaysia" /> }
