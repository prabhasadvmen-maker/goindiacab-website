import type { Metadata } from "next"
import { EnIeClusterPage, enIeClusterMetadata } from "@/src/components/enIe/EnIeClusterPage"
import { SaClusterPage, saClusterMetadata } from "@/src/components/arSa/SaClusterPage"

// Ireland and Saudi Arabia use the same page name, so one route file serves both countries.
const PAGE = "delhi-to-taj-mahal-taxi"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-ie" }, { slug: "ar-sa" }] }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return (await params).slug === "ar-sa" ? saClusterMetadata(PAGE) : enIeClusterMetadata(PAGE)
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (await params).slug === "ar-sa" ? <SaClusterPage slug={PAGE} /> : <EnIeClusterPage slug={PAGE} />
}
