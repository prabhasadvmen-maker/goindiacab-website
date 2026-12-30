import { RuClusterPage, ruClusterMetadata } from "@/src/components/ruRu/RuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ru-ru" }] }
export const metadata = ruClusterMetadata("taj-mahal-iz-deli")
export default function Page() { return <RuClusterPage slug="taj-mahal-iz-deli" /> }
