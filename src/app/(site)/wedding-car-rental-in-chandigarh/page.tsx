import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { CHD_BY_SLUG } from "@/src/data/chd"

const DATA = CHD_BY_SLUG["wedding-car-rental-in-chandigarh"]

export const metadata = cityMetadata(DATA)

export default function Page() {
  return <CityCabPage c={DATA} />
}
