import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { BHARUCH } from "@/src/data/city/bharuch"

export const metadata = cityMetadata(BHARUCH)

export default function Page() {
  return <CityCabPage c={BHARUCH} />
}
