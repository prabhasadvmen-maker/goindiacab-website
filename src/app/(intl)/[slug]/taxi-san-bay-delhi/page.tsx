import { ViVnClusterPage, viVnClusterMetadata } from "@/src/components/viVn/ViVnClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "vi-vn" }] }
export const metadata = viVnClusterMetadata("taxi-san-bay-delhi")
export default function Page() { return <ViVnClusterPage slug="taxi-san-bay-delhi" /> }
