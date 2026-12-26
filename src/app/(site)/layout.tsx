import { RootShell } from "@/src/components/layout/RootShell";

export { rootMetadata as metadata, rootViewport as viewport } from "@/src/components/layout/RootShell";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell>{children}</RootShell>;
}
