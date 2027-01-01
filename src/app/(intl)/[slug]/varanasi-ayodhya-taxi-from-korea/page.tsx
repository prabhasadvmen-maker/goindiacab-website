import { KoKrClusterPage, koKrClusterMetadata } from "@/src/components/koKr/KoKrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ko-kr" }] }
export const metadata = koKrClusterMetadata("varanasi-ayodhya-taxi-from-korea")
export default function Page() { return <KoKrClusterPage slug="varanasi-ayodhya-taxi-from-korea" /> }
