import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { VAPI } from "@/src/data/city/vapi"

export const metadata = cityMetadata(VAPI)

export default function Page() {
  return <CityCabPage c={VAPI} />
}
