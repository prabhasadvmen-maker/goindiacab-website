import { RuClusterPage, ruClusterMetadata } from "@/src/components/ruRu/RuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ru-ru" }] }
export const metadata = ruClusterMetadata("rishikesh-yoga-tur")
export default function Page() { return <RuClusterPage slug="rishikesh-yoga-tur" /> }
