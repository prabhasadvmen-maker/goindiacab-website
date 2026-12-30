import { EnMyClusterPage, enMyClusterMetadata } from "@/src/components/enMy/EnMyClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-my" }] }
export const metadata = enMyClusterMetadata("varanasi-ayodhya-tour-from-malaysia")
export default function Page() { return <EnMyClusterPage slug="varanasi-ayodhya-tour-from-malaysia" /> }
