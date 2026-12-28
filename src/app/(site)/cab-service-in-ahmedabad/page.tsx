import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { AHMEDABAD } from "@/src/data/city/ahmedabad"

export const metadata = cityMetadata(AHMEDABAD)

export default function Page() {
  return <CityCabPage c={AHMEDABAD} />
}
