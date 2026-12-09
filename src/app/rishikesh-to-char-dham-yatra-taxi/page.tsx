import { CharDhamPage, charDhamMetadata } from "@/src/components/charDham/CharDhamPage"

const SLUG = "rishikesh-to-char-dham-yatra-taxi"

export const metadata = charDhamMetadata(SLUG)

export default function Page() {
  return <CharDhamPage slug={SLUG} />
}
