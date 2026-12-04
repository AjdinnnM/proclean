import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/content/site";
import { Analytics } from "@/components/Analytics";
import { GA4_ID, GOOGLE_ADS_ID, ADS_SPREMAN, TAG_AKTIVAN } from "@/config/tracking";
import { SITE_URL } from "@/lib/site-url";

export const metadata: Metadata = {
  /**
   * Temelj za sve relativne adrese u metapodacima. Bez ovoga Next.js ne zna
   * pretvoriti npr. "/images/og.jpg" u punu adresu, pa Facebook i Google
   * dobiju nepotpun link. Povlači se iz site-url.ts — mijenja se na jednom mjestu.
   */
  metadataBase: new URL(SITE_URL),
  title: `${site.brand.name} — Premium čišćenje u Zagrebu`,
  description: site.hero.subheading,
  manifest: "/site.webmanifest",
  openGraph: {
    title: `${site.brand.name} — Premium čišćenje u Zagrebu`,
    description: site.hero.subheading,
    locale: "hr_HR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="hr"
      className="antialiased"
    >
      <head>
        {/*
          Unaprijed dohvaćamo samo latin rez oba fonta — to je ono što
          se vidi u prvoj sekundi. latin-ext (č, ć, š, ž, đ) preglednik
          povuče sam kad naiđe na ta slova.
        */}
        <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        {TAG_AKTIVAN && (
          <>
            {/* 1. Consent Mode v2 — MORA prije gtag.js. Sve odbijeno dok korisnik ne pristane. */}
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
try{var p=localStorage.getItem('pc_pristanak');if(p==='sve'){gtag('consent','update',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});}}catch(e){}`,
              }}
            />
            {/* 2. Sam tag, asinkrono da ne usporava stranicu */}
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} />
            {/* 3. Konfiguracija — GA4 uvijek, Ads samo kad je ID upisan */}
            <script
              dangerouslySetInnerHTML={{
                __html: `gtag('js',new Date());gtag('config','${GA4_ID}');`
                  + (ADS_SPREMAN ? `gtag('config','${GOOGLE_ADS_ID}');` : ""),
              }}
            />
          </>
        )}
      </head>
      <body
        className="min-h-screen flex flex-col"
        style={{
          fontFamily: "var(--font-v3-body), system-ui, sans-serif",
          background: "#FAFAF7",
          color: "#0A0A0A",
          overflowX: "hidden",
        }}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
