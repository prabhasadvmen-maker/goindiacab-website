import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { GANDHINAGAR } from "@/src/data/city/gandhinagar"

export const metadata = cityMetadata(GANDHINAGAR)

export default function Page() {
  return <CityCabPage c={GANDHINAGAR} />
}
