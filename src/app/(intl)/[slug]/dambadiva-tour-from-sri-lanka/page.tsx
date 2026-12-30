import { EnLkClusterPage, enLkClusterMetadata } from "@/src/components/enLk/EnLkClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-lk" }] }
export const metadata = enLkClusterMetadata("dambadiva-tour-from-sri-lanka")
export default function Page() { return <EnLkClusterPage slug="dambadiva-tour-from-sri-lanka" /> }
