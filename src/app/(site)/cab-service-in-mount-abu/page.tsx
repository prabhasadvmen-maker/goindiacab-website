import { CityCabPage, cityMetadata } from "@/src/components/city/CityCabPage"
import { MOUNT_ABU } from "@/src/data/city/mountAbu"

export const metadata = cityMetadata(MOUNT_ABU)

export default function Page() {
  return <CityCabPage c={MOUNT_ABU} />
}
