import { ChClusterPage, chClusterMetadata } from "@/src/components/ch/ChClusterPage"

export const dynamicParams = false

export function generateStaticParams() {
  return [{ slug: "fr-ch" }]
}

export const metadata = chClusterMetadata("fr", "visa-inde-suisse")

export default function Page() {
  return <ChClusterPage lang="fr" slug="visa-inde-suisse" />
}
