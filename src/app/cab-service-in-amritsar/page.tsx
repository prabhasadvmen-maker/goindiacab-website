import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { AMRITSAR } from "@/src/data/city/amritsar"

export const metadata = cityMetadata(AMRITSAR)

export default function Page() {
  return <CityCabPage c={AMRITSAR} />
}
