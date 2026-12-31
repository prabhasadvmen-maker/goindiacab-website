import { ViVnClusterPage, viVnClusterMetadata } from "@/src/components/viVn/ViVnClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "vi-vn" }] }
export const metadata = viVnClusterMetadata("taxi-hanh-huong-an-do-tu-dong-tam")
export default function Page() { return <ViVnClusterPage slug="taxi-hanh-huong-an-do-tu-dong-tam" /> }
