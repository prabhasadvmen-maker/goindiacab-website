import { CharDhamPage, charDhamMetadata } from "@/src/components/charDham/CharDhamPage"

const SLUG = "haridwar-to-char-dham-yatra-taxi"

export const metadata = charDhamMetadata(SLUG)

export default function Page() {
  return <CharDhamPage slug={SLUG} />
}
