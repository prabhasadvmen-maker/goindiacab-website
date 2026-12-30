import { ChClusterPage, chClusterMetadata } from "@/src/components/ch/ChClusterPage"

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: "de-ch" }]
}

export const metadata = chClusterMetadata("de", "gruppenreise-indien")

export default function Page() {
  return <ChClusterPage lang="de" slug="gruppenreise-indien" />
}
