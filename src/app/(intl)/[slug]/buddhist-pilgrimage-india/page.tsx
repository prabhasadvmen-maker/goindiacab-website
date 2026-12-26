import { ZhCnClusterPage, zhCnClusterMetadata } from "@/src/components/zhCn/ZhCnClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "zh-cn" }]
}

export const metadata = zhCnClusterMetadata("buddhist-pilgrimage-india")

export default function Page() {
  return <ZhCnClusterPage slug="buddhist-pilgrimage-india" />
}
