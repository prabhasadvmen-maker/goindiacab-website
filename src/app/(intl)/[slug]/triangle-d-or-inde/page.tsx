import { FrFrClusterPage, frFrClusterMetadata } from "@/src/components/frFr/FrFrClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "fr-fr" }]
}

export const metadata = frFrClusterMetadata("triangle-d-or-inde")

export default function Page() {
  return <FrFrClusterPage slug="triangle-d-or-inde" />
}
