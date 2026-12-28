import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { VALSAD } from "@/src/data/city/valsad"

export const metadata = cityMetadata(VALSAD)

export default function Page() {
  return <CityCabPage c={VALSAD} />
}
