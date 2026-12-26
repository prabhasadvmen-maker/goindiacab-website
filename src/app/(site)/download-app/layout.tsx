import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Download the Go India Cab App | Book Cabs on Your Phone",
  description: "Get the Go India Cab app to book one-way, round-trip, local and airport cabs from your phone and keep your trip details in one place.",
  alternates: { canonical: "/download-app" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
