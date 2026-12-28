import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { PALANPUR } from "@/src/data/city/palanpur"

export const metadata = cityMetadata(PALANPUR)

export default function Page() {
  return <CityCabPage c={PALANPUR} />
}
