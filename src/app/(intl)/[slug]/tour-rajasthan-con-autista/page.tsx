import { ItItClusterPage, itItClusterMetadata } from "@/src/components/itIt/ItItClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "it-it" }]
}

export const metadata = itItClusterMetadata("tour-rajasthan-con-autista")

export default function Page() {
  return <ItItClusterPage slug="tour-rajasthan-con-autista" />
}
