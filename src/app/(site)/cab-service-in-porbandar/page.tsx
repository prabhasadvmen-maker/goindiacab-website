import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { PORBANDAR } from "@/src/data/city/porbandar"

export const metadata = cityMetadata(PORBANDAR)

export default function Page() {
  return <CityCabPage c={PORBANDAR} />
}
