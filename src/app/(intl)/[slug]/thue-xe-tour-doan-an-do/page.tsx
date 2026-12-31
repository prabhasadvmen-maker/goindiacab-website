import { ViVnClusterPage, viVnClusterMetadata } from "@/src/components/viVn/ViVnClusterPage"

export const dynamicParams = false
export function generateStaticParams() { return [{ slug: "vi-vn" }] }
export const metadata = viVnClusterMetadata("thue-xe-tour-doan-an-do")
export default function Page() { return <ViVnClusterPage slug="thue-xe-tour-doan-an-do" /> }
