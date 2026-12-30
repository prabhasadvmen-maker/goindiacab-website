import { FrFrClusterPage, frFrClusterMetadata } from "@/src/components/frFr/FrFrClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "fr-fr" }]
}

export const metadata = frFrClusterMetadata("quand-partir-en-inde")

export default function Page() {
  return <FrFrClusterPage slug="quand-partir-en-inde" />
}
