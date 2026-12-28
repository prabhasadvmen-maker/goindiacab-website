import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { DWARKA } from "@/src/data/city/dwarka"

export const metadata = cityMetadata(DWARKA)

export default function Page() {
  return <CityCabPage c={DWARKA} />
}
