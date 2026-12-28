import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { JUNAGADH } from "@/src/data/city/junagadh"

export const metadata = cityMetadata(JUNAGADH)

export default function Page() {
  return <CityCabPage c={JUNAGADH} />
}
