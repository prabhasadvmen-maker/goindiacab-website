import { RuClusterPage, ruClusterMetadata } from "@/src/components/ruRu/RuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ru-ru" }] }
export const metadata = ruClusterMetadata("iz-goa-v-deli-agru")
export default function Page() { return <RuClusterPage slug="iz-goa-v-deli-agru" /> }
