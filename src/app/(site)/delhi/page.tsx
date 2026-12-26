import CityServicePage, { generateMetadata as cityMetadata } from "../[slug]/page"

// /delhi used to be served by app/[slug]. The static /delhi folder (needed for /delhi/<cluster>)
// would hide it, so this renders exactly the same page as before.
export async function generateMetadata() {
  return cityMetadata({ params: Promise.resolve({ slug: "delhi" }) })
}

export default function DelhiPage() {
  return <CityServicePage params={Promise.resolve({ slug: "delhi" })} />
}
