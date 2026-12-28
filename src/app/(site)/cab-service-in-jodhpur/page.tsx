import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { JODHPUR } from "@/src/data/city/jodhpur"

export const metadata = cityMetadata(JODHPUR)

export default function Page() {
  return <CityCabPage c={JODHPUR} />
}
