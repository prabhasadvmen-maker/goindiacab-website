import { GoldenTrianglePage, goldenTriangleMetadata } from "@/src/components/goldenTriangle/GoldenTrianglePage"

const SLUG = "delhi-airport-to-jaipur-taxi"

export const metadata = goldenTriangleMetadata(SLUG)

export default function Page() {
  return <GoldenTrianglePage slug={SLUG} />
}
