import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { JAMNAGAR } from "@/src/data/city/jamnagar"

export const metadata = cityMetadata(JAMNAGAR)

export default function Page() {
  return <CityCabPage c={JAMNAGAR} />
}
