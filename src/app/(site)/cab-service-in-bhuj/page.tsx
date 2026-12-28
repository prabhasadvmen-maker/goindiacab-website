import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { BHUJ } from "@/src/data/city/bhuj"

export const metadata = cityMetadata(BHUJ)

export default function Page() {
  return <CityCabPage c={BHUJ} />
}
