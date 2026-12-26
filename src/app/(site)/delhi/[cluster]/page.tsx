import { DelhiClusterPage, delhiClusterMetadata } from "@/src/components/delhi/DelhiClusterPage"
import { DELHI_CLUSTER_SLUGS } from "@/src/data/delhiCluster"

// Delhi service and vehicle cluster pages at /delhi/<cluster>. Only these 14 paths exist.
export const dynamicParams = false

export function generateStaticParams() {
  return DELHI_CLUSTER_SLUGS.map((cluster) => ({ cluster }))
}

type Props = { params: Promise<{ cluster: string }> }

export async function generateMetadata({ params }: Props) {
  const { cluster } = await params
  return delhiClusterMetadata(cluster)
}

export default async function Page({ params }: Props) {
  const { cluster } = await params
  return <DelhiClusterPage slug={cluster} />
}
