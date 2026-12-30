import { RuClusterPage, ruClusterMetadata } from "@/src/components/ruRu/RuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ru-ru" }] }
export const metadata = ruClusterMetadata("taxi-aeroport-deli")
export default function Page() { return <RuClusterPage slug="taxi-aeroport-deli" /> }
