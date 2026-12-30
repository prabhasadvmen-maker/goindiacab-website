import { EnLkClusterPage, enLkClusterMetadata } from "@/src/components/enLk/EnLkClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-lk" }] }
export const metadata = enLkClusterMetadata("india-visa-for-sri-lankans")
export default function Page() { return <EnLkClusterPage slug="india-visa-for-sri-lankans" /> }
