import { EnZaClusterPage, enZaClusterMetadata } from "@/src/components/enZa/EnZaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-za" }] }
export const metadata = enZaClusterMetadata("vrindavan-haridwar-rishikesh-taxi")
export default function Page() { return <EnZaClusterPage slug="vrindavan-haridwar-rishikesh-taxi" /> }
