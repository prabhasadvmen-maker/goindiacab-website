import { EnZaClusterPage, enZaClusterMetadata } from "@/src/components/enZa/EnZaClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-za" }] }
export const metadata = enZaClusterMetadata("varanasi-ayodhya-temple-tour-taxi")
export default function Page() { return <EnZaClusterPage slug="varanasi-ayodhya-temple-tour-taxi" /> }
