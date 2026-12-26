import { ZhCnClusterPage, zhCnClusterMetadata } from "@/src/components/zhCn/ZhCnClusterPage"

export const dynamicParams = false
export function generateStaticParams() {
  return [{ slug: "zh-cn" }]
}

export const metadata = zhCnClusterMetadata("golden-triangle-tour-private-car")

export default function Page() {
  return <ZhCnClusterPage slug="golden-triangle-tour-private-car" />
}
