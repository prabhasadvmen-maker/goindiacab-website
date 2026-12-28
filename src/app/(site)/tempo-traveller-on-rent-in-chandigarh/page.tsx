import { TempoNetwork } from "@/src/components/delhi/TempoNetwork"
import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { CHD_BY_SLUG } from "@/src/data/chd"

const DATA = CHD_BY_SLUG["tempo-traveller-on-rent-in-chandigarh"]

export const metadata = cityMetadata(DATA)

export default function Page() {
  return (
    <>
      <CityCabPage c={DATA} />
      <TempoNetwork current="/tempo-traveller-on-rent-in-chandigarh" wide />
    </>
  )
}
