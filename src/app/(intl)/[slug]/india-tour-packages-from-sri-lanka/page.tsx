import { EnLkClusterPage, enLkClusterMetadata } from "@/src/components/enLk/EnLkClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-lk" }] }
export const metadata = enLkClusterMetadata("india-tour-packages-from-sri-lanka")
export default function Page() { return <EnLkClusterPage slug="india-tour-packages-from-sri-lanka" /> }
