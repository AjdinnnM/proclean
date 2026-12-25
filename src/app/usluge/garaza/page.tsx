import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GarazaShowcaseProvider, BeforeAfterGrid, WorkGallery } from "@/components/GarazaShowcase";
import { Reveal } from "@/components/Reveal";
import { TypewriterText } from "@/components/v3/TypewriterText";
import { InvesticijaCallout } from "@/components/v3/InvesticijaCallout";
import { ServiceIcon } from "@/components/ServiceIcon";
import { SITE_URL, abs } from "@/lib/site-url";
import { faqJsonLd } from "@/lib/schema";
import { PODOVI } from "@/content/garaza-podovi";

export const metadata: Metadata = {
  title: "Strojno pranje garaža Zagreb — Pro Clean | Čišćenje garaža",
  description:
    "Strojno pranje i ribanje garaža u Zagrebu — podzemne garaže, garažna mjesta, epoksi i betonski podovi. Popust za veće površine. Pozovite 099 484 0416.",
  keywords: ["čišćenje garaža Zagreb","pranje garaže Zagreb","čišćenje podzemne garaže","strojno ribanje garaže","Pro Clean garaža Zagreb"],
  alternates: { canonical: abs("/usluge/garaza") },
  openGraph: {
    title: "Strojno pranje garaža Zagreb — Pro Clean",
    description: "Strojno ribanje i temeljito čišćenje garaža u Zagrebu. Cijena po dogovoru.",
    url: abs("/usluge/garaza"),
    siteName: "Pro Clean Zagreb",
    locale: "hr_HR",
    type: "website",
    images: [{ url: abs("/images/photos/img-2381.jpg"), width: 1200, height: 630, alt: "Čišćenje garaže Pro Clean Zagreb" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Čišćenje garaža Zagreb",
  description: "Profesionalno čišćenje podzemnih i nadzemnih garaža u Zagrebu. Metenje, uklanjanje paučine, strojno ribanje.",
  provider: {
    "@type": "LocalBusiness",
    name: "Pro Clean",
    telephone: "+385994840416",
    email: "proclean.hr@outlook.com",
    address: { "@type": "PostalAddress", addressLocality: "Zagreb", postalCode: "10000", addressCountry: "HR" },
    url: SITE_URL,
    openingHours: "Mo-Sa 08:00-20:00",
  },
  areaServed: { "@type": "City", name: "Zagreb" },
  offers: { "@type": "Offer", description: "Čišćenje garaže — cijena po dogovoru", availability: "https://schema.org/InStock" },
};

const FAQ = [
  { q: "Koliko košta čišćenje garaže?", a: "Cijena se dogovara prema kvadraturi i stanju prostora. Pošaljite nam podatke i dobivate ponudu unutar 24h." },
  { q: "Treba li garaža biti prazna?", a: "Idealno da — za najefikasnije čišćenje. Za veće garaže možemo raditi sekcijama pa ostatak ostaje dostupan za parkiranje." },
  { q: "Koliko traje čišćenje?", a: "Ovisi o kvadraturi i stanju poda — garaža koja se redovito pere gotova je puno brže od one koja se nije prala godinama. Kad nam opišete prostor ili pošaljete par fotografija, kažemo vam okvir prije dolaska." },
  { q: "Radite li visokotlačno pranje?", a: "Ne — koristimo stroj za ribanje podova koji ne oštećuje površine ni parkirne oznake." },
  { q: "Mogu li dobiti R1 račun?", a: "Da. Izdajemo R1 za tvrtke, stambene zajednice i upravitelje zgrada bez naknade." },
];

const RELATED = [
  {
    href: "/usluge/stubiste", title: "Čišćenje stubišta", sub: "Redovito i jednokratno",
    icon: <ServiceIcon slug="stubiste" />,
  },
  {
    href: "/usluge/izgradnja", title: "Čišćenje nakon izgradnje", sub: "Spremno za useljenje",
    icon: <ServiceIcon slug="izgradnja" />,
  },
  {
    href: "/usluge/prozori", title: "Pranje prozora", sub: "Obje strane · na visini",
    icon: <ServiceIcon slug="prozori" />,
  },
];

export default function GarazaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }} />

      {/* ── HERO ── */}
      <section className="relative bg-white pt-8 lg:pt-14 pb-0 overflow-hidden">
        {/* Soft blue glow background */}
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 -translate-x-1/2 -z-10 h-[440px] w-[720px] rounded-full opacity-25 blur-[140px] pointer-events-none"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 65%)" }}
        />

        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left — text */}
            <div className="pb-12 lg:pb-20 relative">
              <Reveal variant="up">
                <div className="flex items-center gap-2 mb-6">
                  <Link href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Pro Clean</Link>
                  <span className="text-gray-300">›</span>
                  <span className="text-xs text-gray-500 font-medium">Čišćenje garaža</span>
                </div>
              </Reveal>

              <Reveal variant="up" delay={100}>
                <h1 className="font-semibold text-[#0A0A0A] text-[44px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.03em] mb-6" style={{ fontFamily: "var(--font-v3-display)" }}>
                  Čišćenje garaža<br />
                  <TypewriterText text="koje se vidi." className="italic font-normal text-[#3B82F6]" delay={500} speed={60} />
                </h1>
              </Reveal>

              {/* Description with refined design */}
              <Reveal variant="up" delay={250}>
                <div className="relative pl-5 mb-8 max-w-lg">
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-gradient-to-b from-[#3B82F6] via-[#3B82F6]/60 to-transparent rounded-full" />
                  <p className="text-[16px] lg:text-[17px] leading-[1.55] text-[#3F3F3F]">
                    Strojno ribanje, profesionalna oprema i jasan rezultat. Pod koji blista, paučina koje nema, prostor koji se osjeća svježim.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="up" delay={350}>
                <ul className="grid gap-2.5 mb-9 max-w-md">
                  {[
                    "Metenje, paučina, ribanje — sve u jednom dolasku",
                    "Popust za veće garaže",
                    "Odgovor na upit unutar 24 sata",
                  ].map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] text-[#0A0A0A]"
                      style={{
                        animation: `fadeInLeft 700ms cubic-bezier(0.16,1,0.3,1) ${500 + i * 100}ms backwards`,
                      }}
                    >
                      <span className="mt-0.5 h-5 w-5 rounded-full bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </span>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <style>{`@keyframes fadeInLeft { from { opacity: 0; transform: translateX(-12px) } to { opacity: 1; transform: translateX(0) } }`}</style>
              </Reveal>

              <Reveal variant="up" delay={550}>
                <div className="flex flex-wrap gap-3">
                  <a href="/kontakt" className="group inline-flex items-center gap-2 bg-[#3B82F6] text-white font-medium px-7 py-4 rounded-full hover:bg-[#2563EB] active:scale-[0.97] transition-all text-[15px] shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)]">
                    Zatraži besplatnu ponudu
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </a>
                  <a href="tel:+385994840416" className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] font-medium px-6 py-4 rounded-full text-[14px] border border-black/10 hover:border-[#3B82F6]/40 active:scale-[0.97] transition-all">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                    Nazovi nas
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right — image */}
            <Reveal variant="up" delay={200} className="relative lg:self-stretch flex items-end justify-center lg:justify-end">
              <div className="relative w-full max-w-lg lg:max-w-none h-[360px] lg:h-full lg:min-h-[520px] rounded-[20px] overflow-hidden shadow-2xl shadow-black/10">
                <Image src="/images/services/garaza-karcher.jpg" alt="Kärcher stroj za ribanje poda — Pro Clean garaža Zagreb" fill priority className="object-cover" sizes="(min-width:1024px) 50vw, 100vw" />
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white rounded-[16px] px-5 py-4 shadow-xl flex items-center gap-4 whitespace-nowrap">
                  <div className="text-xl font-extrabold text-[#3B82F6] leading-none">Brz odgovor</div>
                  <div className="text-xs text-gray-500 font-medium leading-tight">unutar 24h</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── INVESTICIJA CALLOUT ── */}
      <InvesticijaCallout />


      <GarazaShowcaseProvider
        images={[
          "/images/photos/garaza/ciscenje-epoksi-poda-garaze-zagreb-prije.jpg",
          "/images/photos/garaza/ciscenje-epoksi-poda-garaze-zagreb-poslije.jpg",
          "/images/photos/garaza/ciscenje-privatne-garaze-zagreb-prije.jpg",
          "/images/photos/garaza/ciscenje-privatne-garaze-zagreb-poslije.jpg",
          "/images/photos/garaza/strojno-pranje-podzemne-garaze-zagreb-prije.jpg",
          "/images/photos/garaza/strojno-pranje-podzemne-garaze-zagreb-poslije.jpg",
          "/images/photos/garaza/ciscenje-garaznog-mjesta-zagreb-prije.jpg",
          "/images/photos/garaza/ciscenje-garaznog-mjesta-zagreb-poslije.jpg",
          "/images/photos/garaza/ciscenje-keramickih-ploca-u-garazi-zagreb-prije.jpg",
          "/images/photos/garaza/ciscenje-keramickih-ploca-u-garazi-zagreb-poslije.jpg",
          "/images/photos/garaza/strojno-pranje-epoksi-poda-garaze-zagreb-prije.jpg",
          "/images/photos/garaza/strojno-pranje-epoksi-poda-garaze-zagreb-poslije.jpg",
          "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-1.jpg",
          "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-2.jpg",
          "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-3.jpg",
          "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-4.jpg",
        ]}
      >
      {/* ── PRIJE / POSLIJE ── */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-5">
          <Reveal className="text-center mb-10 max-w-xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Rezultati</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Strojno pranje garaže —<br />
              <span className="italic font-normal text-[#3B82F6]">prije i poslije.</span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={100}>
            <BeforeAfterGrid
              startIndex={0}
              pairs={[
                { before: "/images/photos/garaza/ciscenje-epoksi-poda-garaze-zagreb-prije.jpg", after: "/images/photos/garaza/ciscenje-epoksi-poda-garaze-zagreb-poslije.jpg", opis: "Epoksi pod podzemne garaže" },
                { before: "/images/photos/garaza/ciscenje-privatne-garaze-zagreb-prije.jpg", after: "/images/photos/garaza/ciscenje-privatne-garaze-zagreb-poslije.jpg", opis: "Privatna garaža u stambenoj zgradi" },
                { before: "/images/photos/garaza/strojno-pranje-podzemne-garaze-zagreb-prije.jpg", after: "/images/photos/garaza/strojno-pranje-podzemne-garaze-zagreb-poslije.jpg", opis: "Podzemna garaža stambene zgrade u Zagrebu" },
                { before: "/images/photos/garaza/ciscenje-garaznog-mjesta-zagreb-prije.jpg", after: "/images/photos/garaza/ciscenje-garaznog-mjesta-zagreb-poslije.jpg", opis: "Garažno mjesto s motociklima" },
                { before: "/images/photos/garaza/ciscenje-keramickih-ploca-u-garazi-zagreb-prije.jpg", after: "/images/photos/garaza/ciscenje-keramickih-ploca-u-garazi-zagreb-poslije.jpg", opis: "Prilaz i rampa podzemne garaže" },
                { before: "/images/photos/garaza/strojno-pranje-epoksi-poda-garaze-zagreb-prije.jpg", after: "/images/photos/garaza/strojno-pranje-epoksi-poda-garaze-zagreb-poslije.jpg", opis: "Garažni hodnik sa zaštitnim rubnjacima" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* ── VIDEO — STROJ U AKCIJI (autoplay) ── */}
      <section className="relative overflow-hidden py-16 lg:py-20 bg-gradient-to-b from-white via-[#E6EEFF] to-[#FAFAF7]">
        {/* soft blue glow accents */}
        <div aria-hidden className="absolute -top-32 -left-24 h-[360px] w-[360px] rounded-full opacity-40 blur-[120px] pointer-events-none" style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 65%)" }} />
        <div aria-hidden className="absolute -bottom-32 -right-24 h-[360px] w-[360px] rounded-full opacity-30 blur-[120px] pointer-events-none" style={{ background: "radial-gradient(circle, #60A5FA 0%, transparent 65%)" }} />

        <div className="relative max-w-4xl mx-auto px-5">
          <Reveal className="text-center mb-10 max-w-xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Uživo</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Stroj na <span className="italic font-normal text-[#3B82F6]">djelu.</span>
            </h2>
            <p className="text-[#3F3F3F] text-[15px] mt-3 leading-relaxed">
              Profesionalno strojno ribanje poda — istovremeno pere, riba i usisava vodu. Bez prskanja, bez nereda.
            </p>
          </Reveal>
          <Reveal variant="up" delay={100}>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 max-w-4xl mx-auto">
              {[
                { src: "/videos/garaza-akcija-1.mp4", poster: "/videos/garaza-akcija-1-poster.jpg" },
                { src: "/videos/garaza-akcija-2.mp4", poster: "/videos/garaza-akcija-2-poster.jpg" },
                { src: "/videos/garaza-akcija-3.mp4", poster: "/videos/garaza-akcija-3-poster.jpg" },
                { src: "/videos/garaza-akcija-4.mp4", poster: "/videos/garaza-akcija-4-poster.jpg" },
              ].map((v) => (
                <div key={v.src} className="relative aspect-[9/16] rounded-[14px] sm:rounded-[20px] overflow-hidden shadow-xl shadow-[#3B82F6]/15 ring-1 ring-white/60 bg-black">
                  <video
                    className="w-full h-full object-cover"
                    src={v.src}
                    poster={v.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── GALERIJA — NAŠ RAD ── */}
      <section className="bg-[#FAFAF7] py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <Reveal className="text-center mb-10 max-w-xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Galerija</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Strojno pranje garaža <span className="italic font-normal text-[#3B82F6]">u Zagrebu.</span>
            </h2>
          </Reveal>
          <Reveal variant="up" delay={100}>
            <WorkGallery
              startIndex={12}
              images={[
                { src: "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-1.jpg", alt: "Kärcher stroj za strojno ribanje poda garaže — Pro Clean Zagreb" },
                { src: "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-2.jpg", alt: "Strojno pranje poda garaže s pjenom — Pro Clean Zagreb" },
                { src: "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-3.jpg", alt: "Čišćenje garaže profesionalnim strojem — Pro Clean Zagreb" },
                { src: "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-4.jpg", alt: "Pod garaže prije i poslije ribanja — Pro Clean Zagreb" },
              ]}
            />
          </Reveal>
        </div>
      </section>
      </GarazaShowcaseProvider>

      {/* ── PODOVI — kartice koje vode na podstranice ── */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Podovi</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[32px] lg:text-[44px] leading-[1.05] tracking-[-0.02em] mb-5"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Nije svaki pod<br />
              <span className="italic font-normal text-[#3B82F6]">isti posao.</span>
            </h2>
            <p className="text-[15px] lg:text-[16px] text-[#3F3F3F] leading-[1.7]">
              Epoksi se muti od prejakog sredstva. Stari beton upija ulje u pore. Keramika se opere, ali fuge ne.
              Prije dolaska nas zanima na čemu radimo — niže piše kako pristupamo svakom podu i što se na njemu
              realno može postići.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
            {PODOVI.map((pod, i) => (
              <Reveal key={pod.slug} delay={i * 80} variant="up" className="h-full">
                <Link
                  href={`/usluge/garaza/podovi/${pod.slug}`}
                  className="group flex h-full flex-col rounded-[20px] overflow-hidden border border-black/5 bg-white hover:border-[#BFDBFE] hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.2)] hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <Image
                      src={pod.slika}
                      alt={pod.slikaAlt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(min-width:1024px) 280px, (min-width:640px) 50vw, 100vw"
                    />
                    <span className="absolute top-2 left-2 lg:top-3 lg:left-3 bg-white/95 backdrop-blur text-[#0A0A0A] text-[9px] lg:text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 lg:px-2.5 lg:py-1 rounded-full">
                      {pod.oznaka}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-3.5 lg:p-5">
                    <h3
                      className="font-semibold text-[#0A0A0A] text-[14.5px] lg:text-[17px] tracking-tight mb-1.5 lg:mb-2"
                      style={{ fontFamily: "var(--font-v3-display)" }}
                    >
                      {pod.naziv}
                    </h3>
                    <p className="text-[12px] lg:text-[13.5px] text-[#6B7280] leading-[1.55] flex-1">{pod.kratko}</p>
                    <span className="mt-3 lg:mt-4 inline-flex items-center gap-1.5 text-[12px] lg:text-[13px] font-semibold text-[#3B82F6]">
                      <span className="lg:hidden">Više</span><span className="hidden lg:inline">Više o ovom podu</span>
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="group-hover:translate-x-0.5 transition-transform">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FULL CTA ── */}
      <section className="py-20 bg-[#FAFAF7]">
        <div className="max-w-[920px] mx-auto px-6 lg:px-10 text-center">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-5">Zatraži ponudu</p>
          <h2 className="text-[36px] lg:text-[52px] leading-[1.02] tracking-[-0.025em] text-[#0A0A0A] font-semibold mb-4" style={{ fontFamily: "var(--font-v3-display)" }}>
            Cijena po dogovoru —<br />
            <span className="text-[#3B82F6] italic font-normal">bez skrivenih troškova.</span>
          </h2>
          <p className="text-[15px] lg:text-[16px] text-[#3F3F3F] leading-[1.65] max-w-[500px] mx-auto mb-10">
            Kontaktirajte nas s opisom prostora. Ponudu šaljemo unutar 2 sata.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="/kontakt" className="group inline-flex items-center justify-center gap-2 bg-[#3B82F6] text-white font-medium px-7 py-4 rounded-full text-[15px] hover:bg-[#2563EB] transition-all shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)]">
              Zatraži besplatnu ponudu
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
            <a href="tel:+385994840416" className="inline-flex items-center justify-center gap-2 bg-white text-[#0A0A0A] font-medium px-7 py-4 rounded-full text-[15px] border border-black/10 hover:border-[#3B82F6]/40 transition-all">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              099 484 0416
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5">
          <Reveal className="text-center mb-12">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">FAQ</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>Često postavljana pitanja</h2>
          </Reveal>
          <div className="space-y-3">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} delay={i * 60} variant={i % 2 === 0 ? "left" : "right"}>
                <details className="group bg-[#FAFAF7] border border-gray-100 rounded-[16px] overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none font-bold text-[#0A0A0A] text-sm md:text-base">
                    {f.q}
                    <span className="text-gray-400 text-xl shrink-0 group-open:rotate-45 transition-transform duration-200">+</span>
                  </summary>
                  <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">{f.a}</div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── AREAS ── */}
      <section className="bg-[#FAFAF7] py-14">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <Reveal>
            <h2 className="font-semibold text-[#0A0A0A] text-2xl mb-2" style={{ fontFamily: "var(--font-v3-display)" }}>Radimo u cijelom Zagrebu i okolici</h2>
            <p className="text-gray-400 text-sm mb-7">Zagreb i okolica: Samobor, Karlovac, Zaprešić, Jastrebarsko, Lučko i šire.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Trešnjevka","Maksimir","Centar","Dubrava","Novi Zagreb","Sesvete","Črnomerec","Špansko","Stenjevec","Peščenica","Podsljeme","Velika Gorica","Samobor","Zaprešić","Karlovac","Lučko","Jastrebarsko","Sveta Nedelja","Bregana"].map((a) => (
                <span key={a} className="bg-white text-gray-600 text-sm font-medium px-4 py-2 rounded-full border border-gray-200 shadow-sm">{a}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── RELATED ── */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal>
            <h2 className="font-semibold text-[#0A0A0A] text-xl mb-6" style={{ fontFamily: "var(--font-v3-display)" }}>Ostale usluge</h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-4">
            {RELATED.map((s, i) => (
              <Reveal key={s.title} delay={i * 70} variant={i % 2 === 0 ? "left" : "right"}>
                <Link href={s.href} className="group flex items-start gap-4 bg-[#FAFAF7] border border-gray-100 rounded-[20px] p-5 hover:border-blue-300 hover:bg-[#EFF6FF]/40 transition-all h-full">
                  <span className="h-10 w-10 rounded-[12px] bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0 group-hover:bg-[#3B82F6] group-hover:text-white transition-colors duration-300">{s.icon}</span>
                  <div>
                    <h3 className="font-semibold text-[#0A0A0A] text-sm group-hover:text-[#3B82F6] transition-colors">{s.title}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
