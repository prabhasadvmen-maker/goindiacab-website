import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { RAJKOT } from "@/src/data/city/rajkot"

export const metadata = cityMetadata(RAJKOT)

export default function Page() {
  return <CityCabPage c={RAJKOT} />
}
