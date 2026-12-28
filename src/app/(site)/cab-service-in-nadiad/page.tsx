import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { NADIAD } from "@/src/data/city/nadiad"

export const metadata = cityMetadata(NADIAD)

export default function Page() {
  return <CityCabPage c={NADIAD} />
}
