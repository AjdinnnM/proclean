import type { Metadata, Viewport } from "next";
import { TabBar } from "@/components/portal/TabBar";

/**
 * Izgled portala za radnike.
 *
 * Odvojen od marketinške stranice: nema zaglavlja, podnožja ni poveznica
 * prema uslugama. Boje stoje kao CSS varijable da se tamna tema dobije
 * jednim upitom, a ne duplanjem svake klase.
 */

export const metadata: Metadata = {
  title: "Pro Clean — portal",
  // Portal nije za trazilice. Ovo vrijedi i za sve stranice ispod njega.
  robots: { index: false, follow: false },
  manifest: "/portal.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Pro Clean",
    statusBarStyle: "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Da se aplikacija ne zumira dvoklikom na polje, kao prava aplikacija.
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

const BOJE = `
.portal {
  --p-bg: #FAFAF7;
  --p-card: #FFFFFF;
  --p-text: #0A0A0A;
  --p-sub: #6B7280;
  --p-line: rgba(10, 10, 10, 0.06);
  --p-soft: rgba(59, 130, 246, 0.12);
  --p-mute: #F1F1EE;
  --p-blue: #1D4ED8;
  --p-action: #2563EB;
  --p-late: #DC2626;
  --p-late-text: #B91C1C;
  --p-late-soft: rgba(220, 38, 38, 0.12);
  --p-late-card: #FFF5F5;
  --p-nav: rgba(255, 255, 255, 0.94);
  --p-shadow: 0 1px 2px rgba(10, 10, 10, 0.04), 0 6px 16px rgba(10, 10, 10, 0.04);
}

@media (prefers-color-scheme: dark) {
  .portal {
    --p-bg: #000000;
    --p-card: #1C1C1E;
    --p-text: #F5F5F7;
    --p-sub: #A1A1AA;
    --p-line: rgba(255, 255, 255, 0.08);
    --p-soft: rgba(59, 130, 246, 0.22);
    --p-mute: #2C2C2E;
    --p-blue: #93C5FD;
    --p-late: #EF4444;
    --p-late-text: #FCA5A5;
    --p-late-soft: rgba(239, 68, 68, 0.22);
    --p-late-card: #2A1416;
    --p-nav: rgba(18, 18, 20, 0.94);
    --p-shadow: none;
  }
}
`;

export default function PortalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <style>{BOJE}</style>
      <div
        className="portal min-h-screen w-full bg-[var(--p-bg)] text-[var(--p-text)]"
        style={{
          fontFamily:
            "-apple-system, 'SF Pro Text', var(--font-v3-body), system-ui, sans-serif",
        }}
      >
        {/* Mjesta za donju navigaciju, da zadnja kartica ne zavrsi ispod nje. */}
        <div className="mx-auto w-full max-w-[520px] pb-[112px]">{children}</div>
        <TabBar />
      </div>
    </>
  );
}
