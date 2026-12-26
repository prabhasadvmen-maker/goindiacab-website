import { EnNzClusterPage, enNzClusterMetadata } from "@/src/components/enNz/EnNzClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "en-nz" }] }
export const metadata = enNzClusterMetadata("rishikesh-himalaya-trip-from-delhi")
export default function Page() { return <EnNzClusterPage slug="rishikesh-himalaya-trip-from-delhi" /> }
