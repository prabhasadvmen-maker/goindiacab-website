import { ZhCnClusterPage, zhCnClusterMetadata } from "@/src/components/zhCn/ZhCnClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "zh-cn" }]
}

export const metadata = zhCnClusterMetadata("india-visa-guide-for-chinese")

export default function Page() {
  return <ZhCnClusterPage slug="india-visa-guide-for-chinese" />
}
