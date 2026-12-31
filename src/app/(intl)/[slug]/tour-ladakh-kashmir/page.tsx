import { ViVnClusterPage, viVnClusterMetadata } from "@/src/components/viVn/ViVnClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "vi-vn" }] }
export const metadata = viVnClusterMetadata("tour-ladakh-kashmir")
export default function Page() { return <ViVnClusterPage slug="tour-ladakh-kashmir" /> }
