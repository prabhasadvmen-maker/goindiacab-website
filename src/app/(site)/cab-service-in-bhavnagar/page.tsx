import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { BHAVNAGAR } from "@/src/data/city/bhavnagar"

export const metadata = cityMetadata(BHAVNAGAR)

export default function Page() {
  return <CityCabPage c={BHAVNAGAR} />
}
