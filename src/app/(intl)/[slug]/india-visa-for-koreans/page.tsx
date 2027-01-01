import { KoKrClusterPage, koKrClusterMetadata } from "@/src/components/koKr/KoKrClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "ko-kr" }] }
export const metadata = koKrClusterMetadata("india-visa-for-koreans")
export default function Page() { return <KoKrClusterPage slug="india-visa-for-koreans" /> }
