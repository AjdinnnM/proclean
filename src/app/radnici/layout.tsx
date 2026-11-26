import type { Metadata } from "next";

/**
 * Interni portal — ne smije u Google.
 *
 * robots.ts već zabranjuje puzanje po /radnici, ali to nije dovoljno:
 * ako netko negdje stavi link na portal, Google ga može indeksirati iako ga
 * ne smije pročitati, i onda se u rezultatima pojavi gola adresa bez opisa.
 * Ova oznaka to zabranjuje izričito, za portal i sve stranice ispod njega.
 */
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function RadniciLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
