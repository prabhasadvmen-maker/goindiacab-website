import { AgraClusterPage, clusterMetadata } from "@/src/components/agra/AgraClusterPage"

const SLUG = "best-time-to-visit-taj-mahal-from-delhi"

export const metadata = clusterMetadata(SLUG)

export default function Page() {
  return <AgraClusterPage slug={SLUG} />
}
