import { RuClusterPage, ruClusterMetadata } from "@/src/components/ruRu/RuClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ru-ru" }] }
export const metadata = ruClusterMetadata("zolotoy-treugolnik-indii")
export default function Page() { return <RuClusterPage slug="zolotoy-treugolnik-indii" /> }
