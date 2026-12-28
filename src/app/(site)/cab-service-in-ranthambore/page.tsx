import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { RANTHAMBORE } from "@/src/data/city/ranthambore"

export const metadata = cityMetadata(RANTHAMBORE)

export default function Page() {
  return <CityCabPage c={RANTHAMBORE} />
}
