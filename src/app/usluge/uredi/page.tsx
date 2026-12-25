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
  title: "Održavanje ureda Zagreb — Pro Clean | Redovito čišćenje ureda",
  description:
    "Redovito održavanje i čišćenje ureda u Zagrebu — dnevno, tjedno ili po dogovoru, izvan radnog vremena. Radni stolovi, sanitarije, kuhinja, podovi. R1 račun. 099 484 0416.",
  keywords: [
    "održavanje ureda Zagreb",
    "čišćenje ureda Zagreb",
    "redovito čišćenje ureda",
    "čišćenje poslovnih prostora Zagreb",
    "spremačica za ured Zagreb",
    "čišćenje ureda izvan radnog vremena",
    "Pro Clean Zagreb",
  ],
  // Stranica je napravljena, ali jos nije za objavu. Bez ovoga bi je
  // trazilice nasle i prije nego sto na nju itko uputi poveznicu.
  robots: { index: false, follow: false },
  alternates: { canonical: abs("/usluge/uredi") },
  openGraph: {
    title: "Održavanje ureda Zagreb — Pro Clean",
    description:
      "Redovito čišćenje ureda u Zagrebu, izvan radnog vremena. Dogovoreni ritam, ista ekipa, R1 račun.",
    url: abs("/usluge/uredi"),
    type: "website",
  },
};

/** Ono što se u uredu čisti svaki put. */
const OPSEG = [
  {
    title: "Radni stolovi",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="3" rx="1" /><path d="M5 10v10" /><path d="M19 10v10" /><path d="M9 14h6" />
      </svg>
    ),
  },
  {
    title: "Sanitarije",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M7 12V5a2 2 0 0 1 4 0" /><path d="M11 5h2" />
      </svg>
    ),
  },
  {
    title: "Čajna kuhinja",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 0 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><line x1="6" y1="2" x2="6" y2="4" /><line x1="10" y1="2" x2="10" y2="4" />
      </svg>
    ),
  },
  {
    title: "Staklene pregrade",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M12 3v18" /><path d="M6 8l3 3" />
      </svg>
    ),
  },
  {
    title: "Podovi",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M3 15h18" /><path d="M9 3v6" /><path d="M15 15v6" />
      </svg>
    ),
  },
  {
    title: "Ulaz i hodnici",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /><path d="M2 21h20" /><circle cx="13" cy="12" r="1" />
      </svg>
    ),
  },
  {
    title: "Koševi i otpad",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6h18" /><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" /><path d="M5 6l1 14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-14" />
      </svg>
    ),
  },
  {
    title: "Sale za sastanke",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><circle cx="17" cy="9" r="2.5" /><path d="M16 15.5a5 5 0 0 1 5 4.5" />
      </svg>
    ),
  },
  {
    title: "Prozori iznutra",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="1.5" /><path d="M12 3v18" /><path d="M3 12h18" />
      </svg>
    ),
  },
];

/**
 * Ritam dolaska. Namjerno bez cijena i bez obećanog trajanja — oboje ovisi
 * o kvadraturi i broju ljudi, pa se dogovara nakon pregleda.
 */
const RITAM = [
  {
    naslov: "Svaki radni dan",
    tekst:
      "Za urede s više desetaka ljudi, gdje se kuhinja i sanitarije koriste cijeli dan. Dolazimo rano ujutro ili nakon zatvaranja.",
  },
  {
    naslov: "Nekoliko puta tjedno",
    tekst:
      "Najčešći dogovor. Dva ili tri dolaska tjedno drže ured urednim bez da plaćate dnevnu uslugu.",
  },
  {
    naslov: "Jednom tjedno",
    tekst:
      "Za manje urede i agencije. Jedan temeljit prolaz tjedno, plus dubinsko čišćenje po dogovoru.",
  },
];

const FAQ = [
  {
    q: "Dolazite li izvan radnog vremena?",
    a: "Da, i to je pravilo, a ne iznimka. Najčešće radimo rano ujutro prije dolaska zaposlenika ili navečer nakon zatvaranja. Ako vam odgovara da radimo tijekom dana, i to je moguće — idemo prostorijom po prostoriju da nikoga ne ometamo.",
  },
  {
    q: "Dolazi li uvijek ista ekipa?",
    a: "Da. Kod redovitog održavanja raspoređujemo istu ekipu na isti prostor. Tako ne morate svaki put objašnjavati gdje je što, koja vrata se zaključavaju i što se ne dira.",
  },
  {
    q: "Tko nabavlja sredstva i papirnatu galanteriju?",
    a: "Sredstva i opremu donosimo mi i uračunati su u cijenu. Papirnate ručnike, toaletni papir i vreće možemo nabavljati i dopunjavati umjesto vas — to se dogovara posebno.",
  },
  {
    q: "Kako se određuje cijena?",
    a: "Prema kvadraturi, broju zaposlenih i ritmu dolazaka. Dolazimo na besplatan pregled, pa dobivate ponudu s fiksnom mjesečnom cijenom — bez naknadnih stavki.",
  },
  {
    q: "Moramo li potpisati ugovor na godinu dana?",
    a: "Ne. Možete početi s jednokratnim generalnim čišćenjem pa vidjeti odgovara li vam, a redovito održavanje dogovaramo na otkazni rok koji vama odgovara.",
  },
  {
    q: "Izdajete li R1 račun?",
    a: "Da. Pro Clean izdaje R1 račun za svaku uslugu, pa je trošak uredno knjižen.",
  },
];

export default function UrediPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            uslugaJsonLd({
              naziv: "Održavanje ureda Zagreb",
              opis:
                "Redovito čišćenje i održavanje ureda u Zagrebu — dogovorenim ritmom, izvan radnog vremena. Radni stolovi, sanitarije, čajna kuhinja, staklene pregrade i podovi.",
              putanja: "/usluge/uredi",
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
                  <span className="text-xs font-medium text-gray-500">Održavanje ureda</span>
                </div>
              </Reveal>

              <Reveal variant="up" delay={100}>
                <h1
                  className="mb-6 text-[40px] font-semibold leading-[0.98] tracking-[-0.03em] text-[#0A0A0A] sm:text-[52px] lg:text-[64px]"
                  style={{ fontFamily: "var(--font-v3-display)" }}
                >
                  Održavanje<br />
                  <TypewriterText text="ureda." className="italic font-normal text-[#3B82F6]" delay={500} speed={70} />
                </h1>
              </Reveal>

              <Reveal variant="up" delay={250}>
                <div className="relative mb-8 max-w-lg pl-5">
                  <span className="absolute bottom-1.5 left-0 top-1.5 w-[2px] rounded-full bg-gradient-to-b from-[#3B82F6] via-[#3B82F6]/60 to-transparent" />
                  <p className="text-[16px] leading-[1.55] text-[#3F3F3F] lg:text-[17px]">
                    Dolazimo <strong className="text-[#0A0A0A]">dogovorenim ritmom, izvan radnog vremena</strong> — prije nego
                    itko dođe ili nakon što svi odu. Ujutro zatječete uredan ured i nitko nije izgubio ni minutu rada.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="up" delay={350}>
                <ul className="mb-9 grid max-w-md gap-2.5">
                  {[
                    "Dnevno, nekoliko puta tjedno ili tjedno — kako vam odgovara",
                    "Ista ekipa na vašem prostoru, bez objašnjavanja ispočetka",
                    "Fiksna mjesečna cijena, vlastita sredstva, R1 račun",
                  ].map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] text-[#0A0A0A]"
                      style={{ animation: `urFadeInLeft 700ms cubic-bezier(0.16,1,0.3,1) ${500 + i * 100}ms backwards` }}
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#3B82F6]">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
                <style>{`@keyframes urFadeInLeft { from { opacity: 0; transform: translateX(-12px) } to { opacity: 1; transform: translateX(0) } }`}</style>
              </Reveal>

              <Reveal variant="up" delay={550}>
                <div className="flex flex-wrap gap-3">
                  <a href="/kontakt" className="group inline-flex items-center gap-2 rounded-full bg-[#3B82F6] px-7 py-4 text-[15px] font-medium text-white shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)] transition-all hover:bg-[#2563EB] active:scale-[0.97]">
                    Zatraži besplatan pregled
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
                    src="/images/photos/vukovarska/vukovarska-usisavanje.jpg"
                    alt="Djelatnik Pro Cleana usisava uz prozor u poslovnoj zgradi na Vukovarskoj u Zagrebu"
                    fill
                    priority
                    className="object-cover"
                    sizes="(min-width:1024px) 460px, 100vw"
                  />
                </div>
                <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#0A0A0A] shadow-sm backdrop-blur">
                  Naša ekipa na terenu
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── ZAŠTO IZVAN RADNOG VREMENA ── */}
      <section className="bg-[#FAFAF7] py-14 lg:py-18">
        <div className="mx-auto max-w-5xl px-5">
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <Reveal variant="up">
              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Kad dolazimo</p>
              <h2
                className="mb-4 text-[24px] font-semibold leading-[1.1] tracking-[-0.02em] text-[#0A0A0A] lg:text-[32px]"
                style={{ fontFamily: "var(--font-v3-display)" }}
              >
                Dok je ured prazan, <span className="italic font-normal text-[#3B82F6]">posao ide brže.</span>
              </h2>
              <p className="text-[15px] leading-[1.7] text-[#3F3F3F]">
                Čišćenje oko ljudi koji rade traje dulje i uvijek nešto ostane nedovršeno — stol koji se ne smije dirati,
                sala koja je zauzeta, usisavač koji smeta na sastanku. Zato dolazimo prije nego itko dođe ili nakon što svi
                odu. Vi ujutro samo otključate.
              </p>
            </Reveal>

            <Reveal variant="fade" delay={150}>
              <div className="relative overflow-hidden rounded-[20px] shadow-lg shadow-black/10">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/images/photos/vukovarska/vukovarska-nocu.jpg"
                    alt="Poslovna zgrada na Vukovarskoj u Zagrebu noću, dok Pro Clean radi unutra"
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

      {/* ── OPSEG ── */}
      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mx-auto mb-9 max-w-2xl text-center">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Što čistimo</p>
            <h2
              className="text-[32px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0A0A0A] lg:text-[44px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Cijeli ured —<br />
              <span className="italic font-normal text-[#3B82F6]">svaki put jednako.</span>
            </h2>
          </Reveal>

          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-2.5 sm:gap-4">
            {OPSEG.map((t, i) => (
              <Reveal key={t.title} delay={i * 60} variant="up">
                <div className="group flex h-full cursor-default flex-col items-center justify-center gap-2.5 rounded-[16px] border border-gray-100 bg-[#FAFAF7] px-2 py-5 text-center transition-all duration-300 hover:border-[#BFDBFE] hover:bg-white hover:shadow-[0_12px_28px_-12px_rgba(59,130,246,0.25)] sm:px-3 sm:py-7">
                  <span className="text-[#3B82F6] transition-transform duration-300 group-hover:scale-110">{t.icon}</span>
                  <h3 className="text-[11.5px] font-medium leading-tight text-[#0A0A0A] sm:text-[13.5px]">{t.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── RITAM ── */}
      <section className="bg-[#FAFAF7] py-14 lg:py-18">
        <div className="mx-auto max-w-5xl px-5">
          <Reveal className="mx-auto mb-9 max-w-xl text-center">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Ritam</p>
            <h2
              className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0A0A0A] lg:text-[40px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Koliko često <span className="italic font-normal text-[#3B82F6]">dolazimo.</span>
            </h2>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3">
            {RITAM.map((r, i) => (
              <Reveal key={r.naslov} delay={i * 80} variant="up">
                <div className="h-full rounded-[18px] border border-gray-100 bg-white p-6 shadow-[0_2px_14px_-6px_rgba(10,10,10,0.1)]">
                  <h3 className="mb-2 text-[16px] font-semibold text-[#0A0A0A]">{r.naslov}</h3>
                  <p className="text-[14px] leading-[1.65] text-[#3F3F3F]">{r.tekst}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={260}>
            <p className="mx-auto mt-7 max-w-xl text-center text-[13.5px] leading-[1.6] text-[#6B7280]">
              Ne znate što vam treba? Dođemo na pregled i predložimo ritam prema kvadraturi i broju ljudi.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-white py-14 lg:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="mx-auto mb-10 max-w-xl text-center">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Naš proces</p>
            <h2
              className="text-[28px] font-semibold leading-[1.05] tracking-[-0.02em] text-[#0A0A0A] lg:text-[40px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              4 koraka do<br />
              <span className="italic font-normal text-[#3B82F6]">urednog ureda.</span>
            </h2>
          </Reveal>

          <ProcessFlow koraci={KORACI} />
        </div>
      </section>

      {/* ── FULL CTA ── */}
      <section className="bg-[#FAFAF7] py-20">
        <div className="mx-auto max-w-[920px] px-6 text-center lg:px-10">
          <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#3B82F6]">Zatraži ponudu</p>
          <h2
            className="mb-4 text-[36px] font-semibold leading-[1.02] tracking-[-0.025em] text-[#0A0A0A] lg:text-[52px]"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Vaši ljudi rade svoj posao —<br />
            <span className="italic font-normal text-[#3B82F6]">ured prepustite nama.</span>
          </h2>
          <p className="mx-auto mb-10 max-w-[500px] text-[15px] leading-[1.65] text-[#3F3F3F] lg:text-[16px]">
            Javite nam kvadraturu i koliko vas je. Dolazimo na besplatan pregled, ponudu šaljemo unutar 24 sata.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a href="/kontakt" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#3B82F6] px-7 py-4 text-[15px] font-medium text-white shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)] transition-all hover:bg-[#2563EB]">
              Zatraži besplatan pregled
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
      <section className="bg-white py-20">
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
                <details className="group overflow-hidden rounded-[16px] border border-gray-100 bg-[#FAFAF7]">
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
      <section className="bg-[#FAFAF7] py-14">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <Reveal>
            <h2 className="mb-2 text-2xl font-extrabold text-[#0A0A0A]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Radimo u cijelom Zagrebu i okolici
            </h2>
            <p className="mb-7 text-sm text-gray-400">Zagreb i okolica: Samobor, Karlovac, Zaprešić, Jastrebarsko, Lučko i šire.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Trešnjevka", "Maksimir", "Centar", "Dubrava", "Novi Zagreb", "Sesvete", "Črnomerec", "Špansko", "Stenjevec", "Peščenica", "Podsljeme", "Velika Gorica", "Samobor", "Zaprešić", "Karlovac", "Lučko", "Jastrebarsko", "Sveta Nedelja", "Bregana"].map((a) => (
                <span key={a} className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 shadow-sm">{a}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── RELATED ── */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <h2 className="mb-6 text-xl font-semibold text-[#0A0A0A]" style={{ fontFamily: "var(--font-v3-display)" }}>Ostale usluge</h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { href: "/usluge/poslovni-prostori", title: "Generalno čišćenje", sub: "Poslovni prostori i stanovi", icon: <ServiceIcon slug="poslovni-prostori" /> },
              { href: "/usluge/garaza", title: "Čišćenje garaža", sub: "Strojno ribanje i pranje podova", icon: <ServiceIcon slug="garaza" /> },
              { href: "/usluge/prozori", title: "Pranje prozora", sub: "Iznutra i izvana · na visini", icon: <ServiceIcon slug="prozori" /> },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 70} variant={i % 2 === 0 ? "left" : "right"}>
                <Link href={s.href} className="group flex h-full items-start gap-4 rounded-[20px] border border-gray-100 bg-[#FAFAF7] p-5 transition-all hover:border-blue-300 hover:bg-[#EFF6FF]/40">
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
