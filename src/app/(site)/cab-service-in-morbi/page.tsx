import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { MORBI } from "@/src/data/city/morbi"

export const metadata = cityMetadata(MORBI)

export default function Page() {
  return <CityCabPage c={MORBI} />
}
