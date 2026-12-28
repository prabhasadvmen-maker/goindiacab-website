import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { BHARATPUR } from "@/src/data/city/bharatpur"

export const metadata = cityMetadata(BHARATPUR)

export default function Page() {
  return <CityCabPage c={BHARATPUR} />
}
