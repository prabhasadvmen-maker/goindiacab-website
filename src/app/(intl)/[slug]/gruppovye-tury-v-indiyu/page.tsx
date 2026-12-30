import { RuClusterPage, ruClusterMetadata } from "@/src/components/ruRu/RuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ru-ru" }] }
export const metadata = ruClusterMetadata("gruppovye-tury-v-indiyu")
export default function Page() { return <RuClusterPage slug="gruppovye-tury-v-indiyu" /> }
