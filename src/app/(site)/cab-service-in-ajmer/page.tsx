import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { AJMER } from "@/src/data/city/ajmer"

export const metadata = cityMetadata(AJMER)

export default function Page() {
  return <CityCabPage c={AJMER} />
}
