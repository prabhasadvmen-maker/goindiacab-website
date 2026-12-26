import { ZhCnClusterPage, zhCnClusterMetadata } from "@/src/components/zhCn/ZhCnClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "zh-cn" }]
}

export const metadata = zhCnClusterMetadata("india-travel-safety-guide")

export default function Page() {
  return <ZhCnClusterPage slug="india-travel-safety-guide" />
}
