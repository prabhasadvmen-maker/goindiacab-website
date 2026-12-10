import { GoldenTrianglePage, goldenTriangleMetadata } from "@/src/components/goldenTriangle/GoldenTrianglePage"

const SLUG = "golden-triangle-innova-crysta-taxi"

export const metadata = goldenTriangleMetadata(SLUG)

export default function Page() {
  return <GoldenTrianglePage slug={SLUG} />
}
