import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { LUDHIANA } from "@/src/data/city/ludhiana"

export const metadata = cityMetadata(LUDHIANA)

export default function Page() {
  return <CityCabPage c={LUDHIANA} />
}
