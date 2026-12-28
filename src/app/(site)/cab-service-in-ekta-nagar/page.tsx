import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { EKTA_NAGAR } from "@/src/data/city/ektaNagar"

export const metadata = cityMetadata(EKTA_NAGAR)

export default function Page() {
  return <CityCabPage c={EKTA_NAGAR} />
}
