import { ZhHkClusterPage, zhHkClusterMetadata } from "@/src/components/zhHk/ZhHkClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "zh-hk" }]
}
export const metadata = zhHkClusterMetadata("india-tour-group-hong-kong")

export default function Page() {
  return <ZhHkClusterPage slug="india-tour-group-hong-kong" />
}
