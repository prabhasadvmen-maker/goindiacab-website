import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { CHD_BY_SLUG } from "@/src/data/chd"

const DATA = CHD_BY_SLUG["chandigarh-to-shimla-manali-tour-package"]

export const metadata = cityMetadata(DATA)

export default function Page() {
  return <CityCabPage c={DATA} />
}
