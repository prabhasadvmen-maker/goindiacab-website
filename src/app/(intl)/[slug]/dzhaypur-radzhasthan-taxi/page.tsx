import { RuClusterPage, ruClusterMetadata } from "@/src/components/ruRu/RuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ru-ru" }] }
export const metadata = ruClusterMetadata("dzhaypur-radzhasthan-taxi")
export default function Page() { return <RuClusterPage slug="dzhaypur-radzhasthan-taxi" /> }
