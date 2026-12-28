import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { JAISALMER } from "@/src/data/city/jaisalmer"

export const metadata = cityMetadata(JAISALMER)

export default function Page() {
  return <CityCabPage c={JAISALMER} />
}
