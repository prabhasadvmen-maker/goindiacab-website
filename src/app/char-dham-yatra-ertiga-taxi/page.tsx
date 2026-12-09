import { CharDhamPage, charDhamMetadata } from "@/src/components/charDham/CharDhamPage"

const SLUG = "char-dham-yatra-ertiga-taxi"

export const metadata = charDhamMetadata(SLUG)

export default function Page() {
  return <CharDhamPage slug={SLUG} />
}
