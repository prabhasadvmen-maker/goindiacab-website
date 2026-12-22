import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { JALANDHAR } from "@/src/data/city/jalandhar"

export const metadata = cityMetadata(JALANDHAR)

export default function Page() {
  return <CityCabPage c={JALANDHAR} />
}
