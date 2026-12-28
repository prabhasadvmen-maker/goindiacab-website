import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { ALWAR } from "@/src/data/city/alwar"

export const metadata = cityMetadata(ALWAR)

export default function Page() {
  return <CityCabPage c={ALWAR} />
}
