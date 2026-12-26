import { NcrTaxiPage, ncrMetadata } from "@/src/components/ncr/NcrTaxiPage"

const SLUG = "taxi-service-in-ghaziabad"

export const metadata = ncrMetadata(SLUG)

export default function Page() {
  return <NcrTaxiPage slug={SLUG} />
}
