import { ChClusterPage, chClusterMetadata } from "@/src/components/ch/ChClusterPage"

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: "de-ch" }]
}

export const metadata = chClusterMetadata("de", "indien-wetter-reisezeit")

export default function Page() {
  return <ChClusterPage lang="de" slug="indien-wetter-reisezeit" />
}
