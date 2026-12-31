import { ViVnClusterPage, viVnClusterMetadata } from "@/src/components/viVn/ViVnClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "vi-vn" }] }
export const metadata = viVnClusterMetadata("tour-an-do-tam-giac-vang")
export default function Page() { return <ViVnClusterPage slug="tour-an-do-tam-giac-vang" /> }
