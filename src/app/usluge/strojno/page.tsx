import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { ProcessFlow } from "@/components/v3/ProcessFlow";
import { TypewriterText } from "@/components/v3/TypewriterText";
import { ServiceIcon } from "@/components/ServiceIcon";
import { KORACI } from "@/content/proces-koraka";
import { abs } from "@/lib/site-url";
import { faqJsonLd, uslugaJsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Strojno pranje podova Zagreb — Pro Clean | Beton, epoksi, keramika",
  description:
    "Strojno pranje i ribanje tvrdih podova u Zagrebu — garaže, skladišta, hodnici, trgovine i radionice. Stroj istovremeno riba, pere i usisava vodu. R1 račun. 099 484 0416.",
  keywords: [
    "strojno pranje podova Zagreb",
    "ribanje podova Zagreb",
    "strojno pranje betona",
    "pranje epoksi poda",
    "čišćenje skladišta Zagreb",
    "strojno pranje garaže Zagreb",
    "Pro Clean Zagreb",
  ],
  // Skriveno do objave, kao i stranica za urede.
  robots: { index: false, follow: false },
  alternates: { canonical: abs("/usluge/strojno") },
  openGraph: {
    title: "Strojno pranje podova Zagreb — Pro Clean",
    description:
      "Stroj istovremeno riba, pere i usisava vodu. Beton, epoksi, keramika, kamen i PVC — u Zagrebu i okolici.",
    url: abs("/usluge/strojno"),
    type: "website",
  },
};

/** Podloge koje peremo strojem. */
const PODLOGE = [
  {
    title: "Beton",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="1.5" /><path d="M3 10h18" /><path d="M3 15h18" /><path d="M10 4v6" /><path d="M16 10v5" /><path d="M7 15v5" />
      </svg>
    ),
  },
  {
    title: "Epoksi",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c3.5 4 5.5 6.5 5.5 9A5.5 5.5 0 0 1 12 17.5 5.5 5.5 0 0 1 6.5 12c0-2.5 2-5 5.5-9z" /><path d="M5 21h14" />
      </svg>
    ),
  },
  {
    title: "Keramika",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="1.5" /><path d="M12 3v18" /><path d="M3 12h18" />
      </svg>
    ),
  },
  {
    title: "Kamen i teraco",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 18 9 6l5 7 3-4 4 9z" /><circle cx="8" cy="16" r="1" /><circle cx="15" cy="15" r="1" />
      </svg>
    ),
  },
  {
    title: "PVC i vinil",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 20V8l8-4 8 4v12" /><path d="M4 14h16" /><path d="M12 4v16" />
      </svg>
    ),
  },
  {
    title: "Industrijski podovi",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V9l6 4V9l6 4V3l6 4v14z" /><path d="M3 21h18" />
      </svg>
    ),
  },
];

/** Gdje najčešće radimo. */
const PROSTORI: { title: string; desc: string; href?: string }[] = [
  {
    title: "Garaže i parkirališta",
    desc: "Stambene i poslovne garaže, podzemna parkirališta. Gumeni tragovi, ulje i pijesak.",
    href: "/usluge/garaza",
  },
  {
    title: "Skladišta i hale",
    desc: "Velike površine gdje ručno pranje nema smisla — stroj prolazi u jednom prohodu.",
  },
  {
    title: "Hodnici i ulazi",
    desc: "Reprezentativni dio zgrade po kojem svaki dan prođe najviše ljudi.",
  },
  {
    title: "Trgovine i ugostiteljstvo",
    desc: "Prodajni prostori i kuhinje — radimo izvan radnog vremena.",
  },
  {
    title: "Sportski objekti",
    desc: "Dvorane, svlačionice i wellness — higijena na podu koji je stalno mokar.",
  },
  {
    title: "Radionice",
    desc: "Automehaničarske i industrijske radionice s naslagama ulja i masti.",
  },
];

/** Strojevi na terenu. */
const GALERIJA = [
  { src: "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-1.jpg", opis: "Autostroj u podzemnoj garaži" },
  { src: "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-2.jpg", opis: "Ribanje poda garaže strojem" },
  { src: "/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-3.jpg", opis: "Pranje i usisavanje vode u jednom prohodu" },
  { src: "/images/photos/img-2737.jpg", opis: "Strojno pranje vanjske kamene površine" },
  { src: "/images/photos/img-2752.jpg", opis: "Stroj na popločanom prilazu" },
  { src: "/images/photos/garaza/ciscenje-garaze-zagreb-nakon-ribanja.jpg", opis: "Gumica stroja usisava prljavu vodu" },
];

const FAQ = [
  {
    q: "Po čemu je strojno pranje bolje od ručnog?",
    a: "Stroj u jednom prohodu riba pod četkom, dozira čistu vodu sa sredstvom i odmah usiše prljavu vodu. Kod pranja krpom ista voda se razvlači po podu, pa prljavština završi u fugama. Zato pod nakon stroja ostaje suh i svjetliji.",
  },
  {
    q: "Za koje podove to radite?",
    a: "Beton, epoksi, keramičke pločice, kamen, teraco, PVC i vinil te industrijski podovi. Za parket, laminat i osjetljive obloge dolazimo na pregled — tamo se radi drugom opremom.",
  },
  {
    q: "Koliko traje?",
    a: "Ovisi o kvadraturi i stanju poda — pod koji se redovito pere gotov je puno brže od onog koji se nije prao godinama. Kad nam opišete prostor ili pošaljete par fotografija, kažemo vam okvir prije dolaska.",
  },
  {
    q: "Može li prostor biti u upotrebi dok radimo?",
    a: "U manjim prostorima da — radimo dio po dio, pa je uvijek pola poda prohodno. U garažama i skladištima je bolje da je prazno, i zbog rezultata i zbog sigurnosti, pa tamo najčešće dolazimo izvan radnog vremena.",
  },
  {
    q: "Treba li pod biti prazan?",
    a: "Što je praznije, rezultat je bolji. U garaži možemo raditi i oko parkiranih auta, ali ispod njih tada ostaje neoprano. Ako se sa stanarima može dogovoriti slobodan termin, isplati se.",
  },
  {
    q: "Koliko često treba strojno prati pod?",
    a: "Garaže stambenih zgrada najčešće jednom do dvaput godišnje. Skladišta i prostori s intenzivnim prometom češće — za njih dogovaramo redoviti termin, da se naslage ne stignu uhvatiti.",
  },
  {
    q: "Kako se određuje cijena?",
    a: "Prema kvadraturi, vrsti poda i stupnju zaprljanosti. Pošaljite opis i fotografije — ponudu šaljemo unutar 24 sata.",
  },
];

export default function StrojnoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            uslugaJsonLd({
              naziv: "Strojno pranje podova Zagreb",
              opis:
                "Strojno ribanje i pranje tvrdih podova u Zagrebu — beton, epoksi, keramika, kamen i PVC. Stroj istovremeno pere, riba i usisava vodu.",
              putanja: "/usluge/strojno",
            }),
          ),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }} />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-white pb-0 pt-8 lg:pt-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[440px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[140px]"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 65%)" }}
        />

        <div className="mx-auto max-w-6xl px-5">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div className="relative pb-12 lg:pb-20">
              <Reveal variant="up">
                <div className="mb-6 flex items-center gap-2">
                  <Link href="/" className="text-xs text-gray-400 transition-colors hover:text-gray-600">Pro Clean</Link>
                  <span className="text-gray-300">›</span>
                  <span className="text-xs font-medium text-gray-500">Strojno pranje podova</span>
                </div>
              </Reveal>

              <Reveal variant="up" delay={100}>
                <h1
                  className="mb-6 text-[40px] font-semibold leading-[0.98] tracking-[-0.03em] text-[#0A0A0A] sm:text-[52px] lg:text-[64px]"
                  style={{ fontFamily: "var(--font-v3-display)" }}
                >
                  Strojno pranje<br />
                  <TypewriterText text="podova." className="italic font-normal text-[#3B82F6]" delay={500} speed={70} />
                </h1>
              </Reveal>

              <Reveal variant="up" delay={250}>
                <div className="relative mb-8 max-w-lg pl-5">
                  <span className="absolute bottom-1.5 left-0 top-1.5 w-[2px] rounded-full bg-gradient-to-b from-[#3B82F6] via-[#3B82F6]/60 to-transparent" />
                  <p className="text-[16px] leading-[1.55] text-[#3F3F3F] lg:text-[17px]">
                    Stroj u jednom prohodu <strong className="text-[#0A0A0A]">riba, pere i odmah usiše prljavu vodu</strong>.
                    Zato pod ostaje suh i svjetliji, a prljavština ne završi u fugama kao kod pranja krpom.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="up" delay={350}>
                <ul className="mb-9 grid max-w-md gap-2.5">
                  {[
                    "Beton, epoksi, keramika, kamen, teraco, PVC",
                    "Garaže, skladišta, hodnici, trgovine i radionice",
                    "Vlastiti strojevi i sredstva, R1 račun",
                  ].map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] text-[#0A0A0A]"
                      style={{ animation: `stFadeInLeft 700ms cubic-bezier(0.16,1,0.3,1) ${500 + i * 100}ms backwards` }}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#3B82F6]">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <style>{`@keyframes stFadeInLeft { from { opacity: 0; transform: translateX(-12px) } to { opacity: 1; transform: translateX(0) } }`}</style>
              </Reveal>

              <Reveal variant="up" delay={550}>
                <div className="flex flex-wrap gap-3">
                  <a href="/kontakt" className="group inline-flex items-center gap-2 rounded-full bg-[#3B82F6] px-7 py-4 text-[15px] font-medium text-white shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)] transition-all hover:bg-[#2563EB] active:scale-[0.97]">
                    Zatraži besplatnu ponudu
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="transition-transform group-hover:translate-x-0.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </a>
                  <a href="tel:+385994840416" className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-4 text-[14px] font-medium text-[#0A0A0A] transition-all hover:border-[#3B82F6]/40 active:scale-[0.97]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                    Nazovi nas
                  </a>
                </div>
              </Reveal>
            </div>

            <Reveal variant="fade" delay={200} className="pb-12 lg:pb-20">
              <div className="relative overflow-hidden rounded-[20px] shadow-xl shadow-black/10 lg:rounded-[26px]">
                <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5]">
                  <Image
                    src="/images/photos/vukovarska/vukovarska-strojno-pranje.jpg"
                    alt="Pro Clean strojno pere kameni pod autostrojem u poslovnoj zgradi u Zagrebu"
                    fill
                    priority
                    className="object-cover"
                    sizes="(min-width:1024px) 460px, 100vw"
                  />
                </div>
                <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#0A0A0A] shadow-sm backdrop-blur">
                  Naš stroj na terenu
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── ZAŠTO STROJ ── */}
      <section className="bg-[#FAFAF7] py-14 lg:py-18">
        <div className="mx-auto max-w-5xl px-5">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <Reveal variant="up">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Zašto strojem</p>
              <h2
                className="mb-4 text-[24px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#0A0A0A] lg:text-[32px]"
                style={{ fontFamily: "var(--font-v3-display)" }}
              >
                Krpa razvlači, <span className="italic font-normal text-[#3B82F6]">stroj odnosi.</span>
              </h2>
              <p className="mb-4 text-[15px] leading-[1.7] text-[#3F3F3F]">
                Kod pranja krpom i kantom ista voda putuje po cijelom podu. Prljavština se razrijedi, ali ne nestane — slegne
                se u fuge i pore betona, pa pod nakon sušenja izgleda mutno.
              </p>
              <p className="text-[15px] leading-[1.7] text-[#3F3F3F]">
                Stroj radi tri stvari odjednom: četka riba, mlaznica dozira čistu vodu sa sredstvom, a gumica iza odmah usiše
                prljavu vodu. Ništa se ne vraća na pod i ništa ne ostaje da se samo osuši.
              </p>
            </Reveal>

            <Reveal variant="fade" delay={150}>
              <div className="relative overflow-hidden rounded-[20px] shadow-lg shadow-black/10">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/images/photos/garaza/strojno-pranje-garaze-zagreb-stroj-4.jpg"
                    alt="Autostroj Pro Cleana riba i usisava pod podzemne garaže u Zagrebu"
                    fill
                    className="object-cover"
                    sizes="(min-width:1024px) 460px, 100vw"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PODLOGE ── */}
      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mx-auto mb-9 max-w-2xl text-center">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Podloge</p>
            <h2
              className="text-[32px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0A0A0A] lg:text-[44px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Tvrdi podovi —<br />
              <span className="italic font-normal text-[#3B82F6]">svaki svojom četkom.</span>
            </h2>
          </Reveal>

          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-2.5 sm:gap-4">
            {PODLOGE.map((t, i) => (
              <Reveal key={t.title} delay={i * 60} variant="up">
                <div className="group flex h-full cursor-default flex-col items-center justify-center gap-2.5 rounded-[16px] border border-gray-100 bg-[#FAFAF7] px-2 py-5 text-center transition-all duration-300 hover:border-[#BFDBFE] hover:bg-white hover:shadow-[0_12px_28px_-12px_rgba(59,130,246,0.25)] sm:px-3 sm:py-7">
                  <span className="text-[#3B82F6] transition-transform duration-300 group-hover:scale-110">{t.icon}</span>
                  <h3 className="text-[11.5px] font-medium leading-tight text-[#0A0A0A] sm:text-[13.5px]">{t.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={240}>
            <p className="mx-auto mt-7 max-w-xl text-center text-[13.5px] leading-[1.6] text-[#6B7280]">
              Parket, laminat i osjetljive obloge ne peremo autostrojem — za njih dolazimo na pregled i radimo drugom opremom.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── GALERIJA ── */}
      <section className="bg-[#FAFAF7] py-14 lg:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mx-auto mb-9 max-w-xl text-center">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Naš rad</p>
            <h2
              className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0A0A0A] lg:text-[40px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Strojevi <span className="italic font-normal text-[#3B82F6]">na terenu.</span>
            </h2>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GALERIJA.map((g, i) => (
              <Reveal key={g.src} delay={i * 60} variant="up">
                <div className="group relative overflow-hidden rounded-[18px] shadow-[0_2px_14px_-6px_rgba(10,10,10,0.14)]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={g.src}
                      alt={`${g.opis} — Pro Clean Zagreb`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(min-width:1024px) 360px, (min-width:640px) 50vw, 100vw"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROSTORI ── */}
      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mx-auto mb-9 max-w-xl text-center">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Gdje radimo</p>
            <h2
              className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0A0A0A] lg:text-[40px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Od garaže do<br />
              <span className="italic font-normal text-[#3B82F6]">skladišne hale.</span>
            </h2>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROSTORI.map((p, i) => (
              <Reveal key={p.title} delay={i * 60} variant="up">
                <div className="h-full rounded-[18px] border border-gray-100 bg-[#FAFAF7] p-5">
                  <h3 className="mb-1.5 text-[15px] font-semibold text-[#0A0A0A]">{p.title}</h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#3F3F3F]">{p.desc}</p>
                  {p.href && (
                    <Link href={p.href} className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#3B82F6] hover:underline">
                      Pogledaj stranicu
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-[#FAFAF7] py-14 lg:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mx-auto mb-10 max-w-xl text-center">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Naš proces</p>
            <h2
              className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0A0A0A] lg:text-[40px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              4 koraka do<br />
              <span className="italic font-normal text-[#3B82F6]">čistog poda.</span>
            </h2>
          </Reveal>

          <ProcessFlow koraci={KORACI} />
        </div>
      </section>

      {/* ── FULL CTA ── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[920px] px-6 text-center lg:px-10">
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Zatraži ponudu</p>
          <h2
            className="mb-4 text-[36px] font-semibold leading-[1.02] tracking-[-0.025em] text-[#0A0A0A] lg:text-[52px]"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Pošaljite kvadraturu —<br />
            <span className="italic font-normal text-[#3B82F6]">ostalo je na nama.</span>
          </h2>
          <p className="mx-auto mb-10 max-w-[500px] text-[15px] leading-[1.65] text-[#3F3F3F] lg:text-[16px]">
            Opišite pod i pošaljite par fotografija. Ponudu šaljemo unutar 24 sata.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a href="/kontakt" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#3B82F6] px-7 py-4 text-[15px] font-medium text-white shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)] transition-all hover:bg-[#2563EB]">
              Zatraži besplatnu ponudu
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
            </a>
            <a href="tel:+385994840416" className="inline-flex items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-7 py-4 text-[15px] font-medium text-[#0A0A0A] transition-all hover:border-[#3B82F6]/40">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
              099 484 0416
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-[#FAFAF7] py-20">
        <div className="mx-auto max-w-3xl px-5">
          <Reveal className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#3B82F6]">FAQ</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0A0A0A] md:text-4xl" style={{ fontFamily: "var(--font-v3-display)" }}>
              Često postavljana pitanja
            </h2>
          </Reveal>
          <div className="space-y-3">
            {FAQ.map((f, i) => (
              <Reveal key={f.q} delay={i * 60} variant={i % 2 === 0 ? "left" : "right"}>
                <details className="group overflow-hidden rounded-[16px] border border-gray-100 bg-white">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-sm font-bold text-[#0A0A0A] md:text-base">
                    {f.q}
                    <span className="shrink-0 text-xl text-gray-400 transition-transform duration-200 group-open:rotate-45">+</span>
                  </summary>
                  <div className="px-6 pb-5 text-sm leading-relaxed text-gray-500">{f.a}</div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── AREAS ── */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <Reveal>
            <h2 className="mb-2 text-2xl font-extrabold text-[#0A0A0A]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Radimo u cijelom Zagrebu i okolici
            </h2>
            <p className="mb-7 text-sm text-gray-400">Zagreb i okolica: Samobor, Karlovac, Zaprešić, Jastrebarsko, Lučko i šire.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Trešnjevka", "Maksimir", "Centar", "Dubrava", "Novi Zagreb", "Sesvete", "Črnomerec", "Špansko", "Stenjevec", "Peščenica", "Podsljeme", "Velika Gorica", "Samobor", "Zaprešić", "Karlovac", "Lučko", "Jastrebarsko", "Sveta Nedelja", "Bregana"].map((a) => (
                <span key={a} className="rounded-full border border-gray-200 bg-[#FAFAF7] px-4 py-2 text-sm font-medium text-gray-600 shadow-sm">{a}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── RELATED ── */}
      <section className="bg-[#FAFAF7] py-14">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="mb-6 text-xl font-semibold text-[#0A0A0A]" style={{ fontFamily: "var(--font-v3-display)" }}>Ostale usluge</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { href: "/usluge/garaza", title: "Čišćenje garaža", sub: "Strojno ribanje i pranje podova", icon: <ServiceIcon slug="garaza" /> },
              { href: "/usluge/poslovni-prostori", title: "Generalno čišćenje", sub: "Poslovni prostori i stanovi", icon: <ServiceIcon slug="poslovni-prostori" /> },
              { href: "/usluge/izgradnja", title: "Čišćenje nakon izgradnje", sub: "Novogradnja i renovacije", icon: <ServiceIcon slug="izgradnja" /> },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 70} variant={i % 2 === 0 ? "left" : "right"}>
                <Link href={s.href} className="group flex h-full items-start gap-4 rounded-[20px] border border-gray-100 bg-white p-5 transition-all hover:border-blue-300 hover:bg-[#EFF6FF]/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EFF6FF] text-[#3B82F6] transition-colors duration-300 group-hover:bg-[#3B82F6] group-hover:text-white">{s.icon}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0A0A0A] transition-colors group-hover:text-[#3B82F6]">{s.title}</h3>
                    <p className="mt-0.5 text-xs text-gray-400">{s.sub}</p>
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
