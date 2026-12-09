import { CharDhamPage, charDhamMetadata } from "@/src/components/charDham/CharDhamPage"

const SLUG = "delhi-to-kedarnath-taxi"

export const metadata = charDhamMetadata(SLUG)

export default function Page() {
  return <CharDhamPage slug={SLUG} />
}
