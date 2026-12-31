import { ViVnClusterPage, viVnClusterMetadata } from "@/src/components/viVn/ViVnClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "vi-vn" }] }
export const metadata = viVnClusterMetadata("visa-an-do-cho-nguoi-viet")
export default function Page() { return <ViVnClusterPage slug="visa-an-do-cho-nguoi-viet" /> }
