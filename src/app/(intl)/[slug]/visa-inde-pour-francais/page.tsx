import { FrFrClusterPage, frFrClusterMetadata } from "@/src/components/frFr/FrFrClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "fr-fr" }]
}

export const metadata = frFrClusterMetadata("visa-inde-pour-francais")

export default function Page() {
  return <FrFrClusterPage slug="visa-inde-pour-francais" />
}
