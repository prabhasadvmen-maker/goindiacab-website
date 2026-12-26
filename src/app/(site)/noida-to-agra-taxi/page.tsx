import { AgraClusterPage, clusterMetadata } from "@/src/components/agra/AgraClusterPage"

const SLUG = "noida-to-agra-taxi"

export const metadata = clusterMetadata(SLUG)

export default function Page() {
  return <AgraClusterPage slug={SLUG} />
}
