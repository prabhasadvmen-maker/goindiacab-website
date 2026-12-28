import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { NAVSARI } from "@/src/data/city/navsari"

export const metadata = cityMetadata(NAVSARI)

export default function Page() {
  return <CityCabPage c={NAVSARI} />
}
