import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { BIKANER } from "@/src/data/city/bikaner"

export const metadata = cityMetadata(BIKANER)

export default function Page() {
  return <CityCabPage c={BIKANER} />
}
