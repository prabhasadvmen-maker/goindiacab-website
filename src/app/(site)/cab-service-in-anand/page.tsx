import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { ANAND } from "@/src/data/city/anand"

export const metadata = cityMetadata(ANAND)

export default function Page() {
  return <CityCabPage c={ANAND} />
}
