import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { KOTA } from "@/src/data/city/kota"

export const metadata = cityMetadata(KOTA)

export default function Page() {
  return <CityCabPage c={KOTA} />
}
