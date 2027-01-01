import { RootShell } from "@/src/components/layout/RootShell";
import { getInternationalPage } from "@/src/data/internationalPages";

export { rootMetadata as metadata, rootViewport as viewport } from "@/src/components/layout/RootShell";

// Separate root layout so that <html> itself carries each market's language and direction.
export default async function CountryRootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const page = getInternationalPage(slug);
  // The Chinese guides for Hong Kong have no main page of their own, so their language is set here.
  const fallback = slug === "zh-hk" ? "zh-HK" : "en";
  return (
    <RootShell lang={page?.lang || page?.locale || fallback} dir={page?.dir || "ltr"}>
      {children}
    </RootShell>
  );
}
