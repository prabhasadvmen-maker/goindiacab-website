import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { AMBALA } from "@/src/data/city/ambala"

export const metadata = cityMetadata(AMBALA)

export default function Page() {
  return <CityCabPage c={AMBALA} />
}
