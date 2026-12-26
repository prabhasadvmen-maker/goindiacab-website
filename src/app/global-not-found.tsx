import type { Metadata } from "next";
import NotFound from "./(site)/not-found";
import { RootShell } from "@/src/components/layout/RootShell";

export const metadata: Metadata = { title: "Page Not Found | GoIndiaCab" };

export default function GlobalNotFound() {
  return (
    <RootShell>
      <NotFound />
    </RootShell>
  );
}
