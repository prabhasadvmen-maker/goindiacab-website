import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { MEHSANA } from "@/src/data/city/mehsana"

export const metadata = cityMetadata(MEHSANA)

export default function Page() {
  return <CityCabPage c={MEHSANA} />
}
