import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { VADODARA } from "@/src/data/city/vadodara"

export const metadata = cityMetadata(VADODARA)

export default function Page() {
  return <CityCabPage c={VADODARA} />
}
