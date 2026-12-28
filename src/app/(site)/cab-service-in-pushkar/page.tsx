import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { PUSHKAR } from "@/src/data/city/pushkar"

export const metadata = cityMetadata(PUSHKAR)

export default function Page() {
  return <CityCabPage c={PUSHKAR} />
}
