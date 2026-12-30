import type { Metadata } from "next"
import { NlNlClusterPage, nlNlClusterMetadata } from "@/src/components/nlNl/NlNlClusterPage"
import { FrMuClusterPage, frMuClusterMetadata } from "@/src/components/frMu/FrMuClusterPage"
import { DeDeClusterPage, deDeClusterMetadata } from "@/src/components/deDe/DeDeClusterPage"

// Netherlands, Mauritius and Germany share this slug.
export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "nl-nl" }, { slug: "fr-mu" }, { slug: "de-de" }] }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  if (slug === "de-de") return deDeClusterMetadata("taxi-delhi-agra")
  return slug === "fr-mu" ? frMuClusterMetadata("taxi-delhi-agra") : nlNlClusterMetadata("taxi-delhi-agra")
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (slug === "de-de") return <DeDeClusterPage slug="taxi-delhi-agra" />
  return slug === "fr-mu" ? <FrMuClusterPage slug="taxi-delhi-agra" /> : <NlNlClusterPage slug="taxi-delhi-agra" />
}
