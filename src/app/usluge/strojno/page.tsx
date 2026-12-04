import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InViewGroup } from "@/components/InViewGroup";
import { Reveal } from "@/components/Reveal";
import { ProcessStepsAnimated } from "@/components/v3/ProcessStepsAnimated";
import { TypewriterText } from "@/components/v3/TypewriterText";
import { ServiceIcon } from "@/components/ServiceIcon";
import { abs } from "@/lib/site-url";
import { faqJsonLd, uslugaJsonLd, TVRTKA } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Strojno pranje podova Zagreb — Pro Clean | Garaže, hale, zgrade",
  description:
    "Strojno pranje i ribanje podova u Zagrebu — garaže, hale, skladišta, trgovine i stubišta. Stroj istovremeno pere, riba i usisava vodu. Besplatna procjena. 099 484 0416.",
  keywords: [
    "strojno pranje podova Zagreb",
    "strojno čišćenje podova Zagreb",
    "pranje podova Zagreb",
    "strojno čišćenje podova cijena",
    "ribanje podova Zagreb",
    "strojno pranje poda garaže",
    "čišćenje poda hale",
    "čišćenje betonskog poda",
    "pranje epoksidnog poda",
    "Pro Clean Zagreb",
  ],
  alternates: { canonical: abs("/usluge/strojno") },
  openGraph: {
    title: "Strojno pranje podova Zagreb — Pro Clean",
    description:
      "Strojno pranje i ribanje podova u Zagrebu — garaže, hale, skladišta, trgovine i stubišta. Besplatna procjena na licu mjesta.",
    url: abs("/usluge/strojno"),
    siteName: "Pro Clean Zagreb",
    locale: "hr_HR",
    type: "website",
    images: [
      {
        url: abs("/images/photos/garaza/strojno-pranje-poda-garaze.jpg"),
        width: 1200,
        height: 630,
        alt: "Strojno pranje poda — Pro Clean Zagreb",
      },
    ],
  },
};

const jsonLd = uslugaJsonLd({
  naziv: "Strojno pranje podova Zagreb",
  opis:
    "Strojno pranje i ribanje tvrdih podova u Zagrebu — beton, epoksid, keramika, kamen i PVC. Garaže, hale, skladišta, trgovine i stubišta stambenih zgrada.",
  putanja: "/usluge/strojno",
});

/** Mrvice — Googleu pokazuju gdje stranica stoji u strukturi. */
const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Pro Clean", item: TVRTKA.url },
    { "@type": "ListItem", position: 2, name: "Strojno pranje podova", item: abs("/usluge/strojno") },
  ],
};

const STEPS = [
  {
    n: "01",
    title: "Pregled i procjena",
    desc: "Dolazimo na lice mjesta, mjerimo kvadraturu i gledamo o kakvom je podu riječ. Ponuda stiže unutar 24 sata — bez obveze.",
  },
  {
    n: "02",
    title: "Priprema površine",
    desc: "Metemo i usisavamo krupnu prljavštinu. Bez toga stroj samo razmazuje prašinu umjesto da je pokupi.",
  },
  {
    n: "03",
    title: "Prvi prolaz strojem",
    desc: "Sredstvo prilagođeno podu i vrsti prljavštine. Prvi prolaz razrahljuje masnoće, gumu i naslage iz pora.",
  },
  {
    n: "04",
    title: "Završni prolaz i sušenje",
    desc: "Drugi prolaz i usisavanje vode u istom hodu. Pod ostaje gotovo suh — prostor je upotrebljiv odmah.",
  },
];

/**
 * Gdje radimo. Garaže i stubišta vode na svoje stranice — isti posjetitelj
 * često traži baš to, a Googleu linkovi pokazuju da su stranice povezane.
 */
const PROSTORI: { title: string; desc: string; href?: string; icon: React.ReactNode }[] = [
  {
    title: "Garaže i parkirališta",
    desc: "Podzemne i nadzemne garaže. Guma, ulje i prašina od kočnica — ono što metla ne skida.",
    href: "/usluge/garaza",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 17h14M6.5 17v2M17.5 17v2" /><path d="M4 13h16l-1.5-5.5A2 2 0 0 0 16.6 6H7.4a2 2 0 0 0-1.9 1.5Z" /><circle cx="7.5" cy="15" r="1" /><circle cx="16.5" cy="15" r="1" />
      </svg>
    ),
  },
  {
    title: "Hale i skladišta",
    desc: "Velike površine, industrijski podovi, regali i prolazi. Radimo i u smjenama da proizvodnja ne stoji.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V9l9-5 9 5v12" /><path d="M3 21h18" /><rect x="8" y="13" width="8" height="8" />
      </svg>
    ),
  },
  {
    title: "Stubišta stambenih zgrada",
    desc: "Stepenice, podesti i ulazi. Strojno ondje gdje prostor dopušta, ručno ondje gdje ne.",
    href: "/usluge/stubiste",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20h4v-4h4v-4h4V8h4V4" /><path d="M3 20h18" />
      </svg>
    ),
  },
  {
    title: "Trgovine i izložbeni prostori",
    desc: "Prodajni prostori, hodnici i izlozi. Dolazimo nakon zatvaranja da vam ne prekidamo rad.",
    href: "/usluge/poslovni-prostori",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9h18l-1 11H4Z" /><path d="M8 9V6a4 4 0 0 1 8 0v3" />
      </svg>
    ),
  },
  {
    title: "Sportske dvorane",
    desc: "Dvorane, teretane i svlačionice. Higijena koja se ne vidi samo na prvi pogled.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h1.5M20.5 12H22" /><rect x="3.5" y="8.5" width="3" height="7" rx="1" /><rect x="17.5" y="8.5" width="3" height="7" rx="1" /><path d="M6.5 12h11" />
      </svg>
    ),
  },
  {
    title: "Nakon građevinskih radova",
    desc: "Ostaci žbuke, ljepila i boje na podu. Prvi prolaz skida grubo, drugi vraća sjaj.",
    href: "/usluge/izgradnja",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m14 7 3-3 4 4-3 3" /><path d="m5 21 9-9" /><path d="M3 19.5 5.5 22" />
      </svg>
    ),
  },
];

/** Vrste podova — ljudi traže baš po materijalu. */
const PODOVI = [
  { naziv: "Beton", opis: "Garaže, hale, skladišta" },
  { naziv: "Epoksid", opis: "Industrijski i garažni podovi" },
  { naziv: "Keramičke pločice", opis: "Stubišta, ulazi, trgovine" },
  { naziv: "Kamen i teraco", opis: "Predvorja i hodnici" },
  { naziv: "PVC i vinil", opis: "Uredi, dvorane, ordinacije" },
  { naziv: "Laminat otporan na vlagu", opis: "Poslovni prostori" },
];

const RAZLOZI = [
  {
    title: "Pere, riba i usisava odjednom",
    desc: "Stroj u jednom prolazu nanosi vodu, riba četkom i odmah usisava prljavu vodu. Nema kante koja se zamuti nakon druge sobe.",
  },
  {
    title: "Pod ostaje gotovo suh",
    desc: "Voda se pokupi istog trena, pa prostor ne mora biti zatvoren satima. Garaža ili trgovina rade dalje.",
  },
  {
    title: "Skida ono što metla ne može",
    desc: "Guma, ulje, masnoća i prašina iz pora betona. To ručno pranje razmaže, a stroj izvuče.",
  },
  {
    title: "Isplativo na velikim površinama",
    desc: "Što je kvadratura veća, to je cijena po metru niža. Zato i radimo hale i garaže, ne samo male prostore.",
  },
];

const FAQ = [
  {
    q: "Koliko košta strojno pranje podova?",
    a: "Cijena se računa po kvadraturi i stanju poda — što je površina veća, cijena po metru je niža. Dolazimo besplatno na procjenu i šaljemo ponudu unutar 24 sata, bez obveze.",
  },
  {
    q: "Koje podove možete strojno prati?",
    a: "Beton, epoksid, keramičke pločice, kamen, teraco, PVC, vinil i laminat otporan na vlagu. Za parket i osjetljive materijale dolazimo na pregled jer stroj nije uvijek pravo rješenje.",
  },
  {
    q: "Koliko traje pranje?",
    a: "Oko 200 m² tipično 2–3 sata. Za veće površine dolazimo s više strojeva ili posao rasporedimo u nekoliko navrata, prema vašem rasporedu.",
  },
  {
    q: "Može li prostor raditi za vrijeme čišćenja?",
    a: "Za manje prostore da — radimo po sekcijama. Za garaže, hale i skladišta preporučamo izvan radnog vremena, zbog brzine i sigurnosti.",
  },
  {
    q: "Mora li pod biti prazan?",
    a: "Idealno je da jest, ali rijetko kad je. Radimo oko regala, vozila i opreme, a po dogovoru u dva navrata kako bi se prostor ispraznio u pola.",
  },
  {
    q: "Radite li i izvan Zagreba?",
    a: "Da. Zagreb i okolica — Samobor, Zaprešić, Velika Gorica, Karlovac i šire. Za veće površine dolazimo i dalje.",
  },
];

const RELATED = [
  { href: "/usluge/garaza", title: "Čišćenje garaža", sub: "Strojno ribanje podova", icon: <ServiceIcon slug="garaza" /> },
  { href: "/usluge/stubiste", title: "Čišćenje stubišta", sub: "Redovito i jednokratno", icon: <ServiceIcon slug="stubiste" /> },
  { href: "/usluge/poslovni-prostori", title: "Poslovni prostori", sub: "Uredi, trgovine, dvorane", icon: <ServiceIcon slug="poslovni-prostori" /> },
];

export default function StrojnoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }} />

      {/* ── HERO ── */}
      <section className="relative bg-white pt-8 lg:pt-14 pb-0 overflow-hidden">
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 -translate-x-1/2 -z-10 h-[440px] w-[720px] rounded-full opacity-25 blur-[140px] pointer-events-none"
          style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 65%)" }}
        />

        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Lijevo — tekst */}
            <div className="pb-12 lg:pb-20 relative">
              <Reveal variant="up">
                <div className="flex items-center gap-2 mb-6">
                  <Link href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Pro Clean</Link>
                  <span className="text-gray-300">›</span>
                  <span className="text-xs text-gray-500 font-medium">Strojno pranje podova</span>
                </div>
              </Reveal>

              <Reveal variant="up" delay={100}>
                <h1 className="font-semibold text-[#0A0A0A] text-[44px] sm:text-[56px] lg:text-[72px] leading-[0.98] tracking-[-0.03em] mb-6" style={{ fontFamily: "var(--font-v3-display)" }}>
                  Strojno pranje<br />
                  <TypewriterText text="podova." className="italic font-normal text-[#3B82F6]" delay={500} speed={70} />
                </h1>
              </Reveal>

              <Reveal variant="up" delay={250}>
                <div className="relative pl-5 mb-8 max-w-lg">
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-gradient-to-b from-[#3B82F6] via-[#3B82F6]/60 to-transparent rounded-full" />
                  <p className="text-[16px] lg:text-[17px] leading-[1.55] text-[#3F3F3F]">
                    Garaže, hale, skladišta, trgovine i stubišta. Stroj
                    <strong className="text-[#0A0A0A]"> pere, riba i usisava vodu u istom prolazu</strong> —
                    pod ostaje gotovo suh.
                  </p>
                </div>
              </Reveal>

              <Reveal variant="up" delay={350}>
                <ul className="grid gap-2.5 mb-9 max-w-md">
                  {[
                    "Beton, epoksid, keramika, kamen, PVC",
                    "Što je površina veća, cijena po m² je niža",
                    "Besplatna procjena na licu mjesta",
                  ].map((item, i) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] text-[#0A0A0A]"
                      style={{ animation: `spFadeInLeft 700ms cubic-bezier(0.16,1,0.3,1) ${500 + i * 100}ms backwards` }}
                    >
                      <span className="mt-0.5 h-5 w-5 rounded-full bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                      </span>
                      <span className="font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal variant="up" delay={550}>
                <div className="flex flex-wrap gap-3">
                  <a href="/kontakt" className="group inline-flex items-center gap-2 bg-[#3B82F6] text-white font-medium px-7 py-4 rounded-full hover:bg-[#2563EB] active:scale-[0.97] transition-all text-[15px] shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)]">
                    Zatraži besplatnu ponudu
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                  </a>
                  <a href="tel:+385994840416" className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] font-medium px-6 py-4 rounded-full text-[14px] border border-black/10 hover:border-[#3B82F6]/40 active:scale-[0.97] transition-all">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                    Nazovi nas
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Desno — slika */}
            <Reveal variant="up" delay={200} className="relative lg:self-stretch flex items-end justify-center lg:justify-end">
              <div className="relative w-full max-w-lg lg:max-w-none h-[360px] lg:h-full lg:min-h-[520px] rounded-[20px] overflow-hidden shadow-2xl shadow-black/10">
                <Image
                  src="/images/photos/garaza/strojno-pranje-poda-garaze.jpg"
                  alt="Strojno pranje poda garaže — Pro Clean Zagreb"
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width:1024px) 50vw, 100vw"
                />
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white rounded-[16px] px-5 py-4 shadow-xl flex items-center gap-4 whitespace-nowrap">
                  <div className="text-xl font-extrabold text-[#3B82F6] leading-none">200 m²</div>
                  <div className="text-xs text-gray-500 font-medium leading-tight">za 2–3 sata</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── GDJE RADIMO ── */}
      <section className="bg-[#FAFAF7] py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Gdje radimo</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Svaki tvrdi pod,<br />
              <span className="italic font-normal text-[#3B82F6]">bez obzira na kvadraturu.</span>
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROSTORI.map((p, i) => {
              const sadrzaj = (
                <InViewGroup className="group relative h-full bg-white rounded-[22px] p-7 border border-black/5 overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(59,130,246,0.3)] hover:border-[#BFDBFE] data-[active=true]:-translate-y-1 data-[active=true]:border-[#BFDBFE]">
                  <div className="h-12 w-12 rounded-[14px] bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center mb-5 transition-colors duration-500 group-hover:bg-[#3B82F6] group-hover:text-white group-data-[active=true]:bg-[#3B82F6] group-data-[active=true]:text-white">
                    {p.icon}
                  </div>
                  <h3 className="font-semibold text-[#0A0A0A] text-[18px] mb-2 tracking-tight" style={{ fontFamily: "var(--font-v3-display)" }}>
                    {p.title}
                  </h3>
                  <p className="text-[14px] text-[#6B7280] leading-[1.6]">{p.desc}</p>
                  {p.href && (
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3B82F6]">
                      Pogledaj uslugu
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="group-hover:translate-x-0.5 transition-transform"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </span>
                  )}
                </InViewGroup>
              );

              return (
                <Reveal key={p.title} delay={i * 70} variant="up">
                  {p.href ? (
                    <Link href={p.href} className="block h-full">{sadrzaj}</Link>
                  ) : (
                    sadrzaj
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── VRSTE PODOVA ── */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-5">
          <Reveal className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Materijali</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Koje podove peremo
            </h2>
            <p className="mt-4 text-[15px] text-[#6B7280] leading-[1.6]">
              Za parket i osjetljive materijale prvo dolazimo na pregled — stroj nije uvijek pravo rješenje i to ćemo vam reći.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PODOVI.map((p, i) => (
              <Reveal key={p.naziv} delay={i * 50} variant="up">
                <div className="bg-[#FAFAF7] border border-black/5 rounded-[18px] px-6 py-5 h-full">
                  <h3 className="font-semibold text-[#0A0A0A] text-[16px] mb-1" style={{ fontFamily: "var(--font-v3-display)" }}>{p.naziv}</h3>
                  <p className="text-[13px] text-[#6B7280]">{p.opis}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── ZAŠTO STROJNO ── */}
      <section className="bg-[#FAFAF7] py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-5">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Zašto strojno</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Razlika koju<br />
              <span className="italic font-normal text-[#3B82F6]">kanta ne može.</span>
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-5">
            {RAZLOZI.map((r, i) => (
              <Reveal key={r.title} delay={i * 80} variant="up">
                <InViewGroup className="group h-full bg-white rounded-[22px] p-7 border border-black/5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(59,130,246,0.3)] data-[active=true]:-translate-y-1">
                  <span className="text-[14px] tabular-nums text-[#9CA3AF] font-medium" style={{ fontFamily: "var(--font-v3-display)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-semibold text-[#0A0A0A] text-[19px] mt-3 mb-2.5 tracking-tight" style={{ fontFamily: "var(--font-v3-display)" }}>
                    {r.title}
                  </h3>
                  <p className="text-[14px] text-[#6B7280] leading-[1.6]">{r.desc}</p>
                </InViewGroup>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCES ── */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-5">
          <Reveal className="text-center max-w-xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Kako radimo</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[32px] lg:text-[44px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>
              Od procjene<br />
              <span className="italic font-normal text-[#3B82F6]">do suhog poda.</span>
            </h2>
          </Reveal>
          <ProcessStepsAnimated steps={STEPS} />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#FAFAF7]">
        <div className="max-w-3xl mx-auto px-5 text-center">
          <Reveal>
            <h2 className="text-[32px] lg:text-[46px] leading-[1.02] tracking-[-0.025em] text-[#0A0A0A] font-semibold mb-4" style={{ fontFamily: "var(--font-v3-display)" }}>
              Recite nam kvadraturu,<br />
              <span className="italic font-normal text-[#3B82F6]">mi šaljemo cijenu.</span>
            </h2>
            <p className="text-[15px] text-[#3F3F3F] mb-8 leading-relaxed">
              Dolazimo besplatno na procjenu. Ponuda stiže unutar 24 sata — bez obveze.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/kontakt" className="group inline-flex items-center justify-center gap-2 bg-[#3B82F6] text-white font-medium px-7 py-4 rounded-full text-[15px] hover:bg-[#2563EB] transition-all shadow-[0_0_30px_-8px_rgba(59,130,246,0.6)]">
                Zatraži besplatnu ponudu
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
              <a href="tel:+385994840416" className="inline-flex items-center justify-center gap-2 bg-white text-[#0A0A0A] font-medium px-7 py-4 rounded-full text-[15px] border border-black/10 hover:border-[#3B82F6]/40 transition-all">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                099 484 0416
              </a>
            </div>
          </Reveal>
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

      {/* ── LOKACIJE ── */}
      <section className="bg-[#FAFAF7] py-14">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <Reveal>
            <h2 className="font-semibold text-[#0A0A0A] text-2xl mb-2" style={{ fontFamily: "var(--font-v3-display)" }}>Radimo u cijelom Zagrebu i okolici</h2>
            <p className="text-gray-400 text-sm mb-7">Zagreb i okolica: Samobor, Karlovac, Zaprešić, Jastrebarsko, Lučko i šire.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Trešnjevka", "Maksimir", "Centar", "Dubrava", "Novi Zagreb", "Sesvete", "Črnomerec", "Špansko", "Stenjevec", "Peščenica", "Podsljeme", "Velika Gorica", "Samobor", "Zaprešić", "Karlovac", "Lučko", "Jastrebarsko", "Sveta Nedelja", "Bregana"].map((a) => (
                <span key={a} className="bg-white text-gray-600 text-sm font-medium px-4 py-2 rounded-full border border-gray-200 shadow-sm">{a}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── OSTALE USLUGE ── */}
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

      <style>{`@keyframes spFadeInLeft { from { opacity: 0; transform: translateX(-12px) } to { opacity: 1; transform: translateX(0) } }`}</style>
    </>
  );
}
