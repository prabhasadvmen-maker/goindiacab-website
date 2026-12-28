import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { SURAT } from "@/src/data/city/surat"

export const metadata = cityMetadata(SURAT)

export default function Page() {
  return <CityCabPage c={SURAT} />
}
