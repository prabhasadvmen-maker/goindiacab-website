import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { UDAIPUR } from "@/src/data/city/udaipur"

export const metadata = cityMetadata(UDAIPUR)

export default function Page() {
  return <CityCabPage c={UDAIPUR} />
}
