import { ViVnClusterPage, viVnClusterMetadata } from "@/src/components/viVn/ViVnClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "vi-vn" }] }
export const metadata = viVnClusterMetadata("taxi-varanasi-song-hang")
export default function Page() { return <ViVnClusterPage slug="taxi-varanasi-song-hang" /> }
