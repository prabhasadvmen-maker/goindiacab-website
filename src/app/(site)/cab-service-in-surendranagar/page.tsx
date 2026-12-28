import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { SURENDRANAGAR } from "@/src/data/city/surendranagar"

export const metadata = cityMetadata(SURENDRANAGAR)

export default function Page() {
  return <CityCabPage c={SURENDRANAGAR} />
}
