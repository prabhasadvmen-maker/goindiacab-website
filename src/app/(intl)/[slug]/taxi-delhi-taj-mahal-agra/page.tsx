import { ViVnClusterPage, viVnClusterMetadata } from "@/src/components/viVn/ViVnClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "vi-vn" }] }
export const metadata = viVnClusterMetadata("taxi-delhi-taj-mahal-agra")
export default function Page() { return <ViVnClusterPage slug="taxi-delhi-taj-mahal-agra" /> }
