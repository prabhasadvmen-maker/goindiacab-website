import { KoKrClusterPage, koKrClusterMetadata } from "@/src/components/koKr/KoKrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ko-kr" }] }
export const metadata = koKrClusterMetadata("buddhist-pilgrimage-taxi-from-korea")
export default function Page() { return <KoKrClusterPage slug="buddhist-pilgrimage-taxi-from-korea" /> }
