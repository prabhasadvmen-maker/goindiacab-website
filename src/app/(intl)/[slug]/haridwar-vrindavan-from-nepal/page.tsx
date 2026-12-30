import { EnNpClusterPage, enNpClusterMetadata } from "@/src/components/enNp/EnNpClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-np" }] }
export const metadata = enNpClusterMetadata("haridwar-vrindavan-from-nepal")
export default function Page() { return <EnNpClusterPage slug="haridwar-vrindavan-from-nepal" /> }
