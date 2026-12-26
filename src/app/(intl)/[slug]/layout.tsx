import { RootShell } from "@/src/components/layout/RootShell";
import { getInternationalPage } from "@/src/data/internationalPages";

export { rootMetadata as metadata, rootViewport as viewport } from "@/src/components/layout/RootShell";

// Separate root layout so that <html> itself carries each market's language and direction.
export default async function CountryRootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ slug: string }> }>) {
  const page = getInternationalPage((await params).slug);
  return (
    <RootShell lang={page?.lang || page?.locale || "en"} dir={page?.dir || "ltr"}>
      {children}
    </RootShell>
  );
}
