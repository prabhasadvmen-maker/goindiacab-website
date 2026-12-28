import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { SOMNATH } from "@/src/data/city/somnath"

export const metadata = cityMetadata(SOMNATH)

export default function Page() {
  return <CityCabPage c={SOMNATH} />
}
