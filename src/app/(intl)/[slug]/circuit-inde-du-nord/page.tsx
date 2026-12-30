import { FrFrClusterPage, frFrClusterMetadata } from "@/src/components/frFr/FrFrClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "fr-fr" }]
}

export const metadata = frFrClusterMetadata("circuit-inde-du-nord")

export default function Page() {
  return <FrFrClusterPage slug="circuit-inde-du-nord" />
}
