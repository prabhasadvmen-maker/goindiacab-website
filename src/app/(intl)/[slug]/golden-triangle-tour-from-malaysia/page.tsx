import { EnMyClusterPage, enMyClusterMetadata } from "@/src/components/enMy/EnMyClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-my" }] }
export const metadata = enMyClusterMetadata("golden-triangle-tour-from-malaysia")
export default function Page() { return <EnMyClusterPage slug="golden-triangle-tour-from-malaysia" /> }
