import { ZhHkClusterPage, zhHkClusterMetadata } from "@/src/components/zhHk/ZhHkClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "zh-hk" }]
}
export const metadata = zhHkClusterMetadata("india-travel-cost-weather-hong-kong")

export default function Page() {
  return <ZhHkClusterPage slug="india-travel-cost-weather-hong-kong" />
}
