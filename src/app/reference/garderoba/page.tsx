import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ImageLightbox } from "@/components/ImageLightbox";
import { Reveal } from "@/components/Reveal";
import { AnimatedStats, type Stat } from "@/components/v3/AnimatedStats";
import { SITE_URL, abs } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Garderoba Store — Čišćenje nakon renovacije coffee shopa | Pro Clean",
  description:
    "Pro Clean angažiran za grubo čišćenje i završnu pripremu prostora coffee shopa Garderoba Store u Zagrebu nakon renovacije. Izvođač adaptacije: Creato adaptacije i dizajn.",
  keywords: [
    "čišćenje nakon renovacije Zagreb",
    "čišćenje coffee shopa",
    "čišćenje nakon adaptacije lokala",
    "Garderoba Store Zagreb",
    "Creato adaptacije i dizajn",
    "priprema lokala za otvaranje",
    "Pro Clean Zagreb",
  ],
  alternates: { canonical: abs("/reference/garderoba") },
  openGraph: {
    title: "Garderoba Store — Čišćenje nakon renovacije | Pro Clean Zagreb",
    description: "Završno čišćenje coffee shopa Garderoba Store nakon adaptacije — stolarija, stakla, sanitarni čvorovi. Izvođač: Creato.",
    url: abs("/reference/garderoba"),
    siteName: "Pro Clean Zagreb",
    locale: "hr_HR",
    type: "website",
    images: [{ url: abs("/images/photos/izgradnja/ciscenje-nakon-izgradnje-poslije.jpg"), width: 1200, height: 630, alt: "Garderoba Store coffee shop — Pro Clean Zagreb" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Garderoba Store — Čišćenje nakon renovacije coffee shopa",
  description: "Pro Clean angažiran za grubo čišćenje i završnu pripremu prostora coffee shopa Garderoba Store u Zagrebu nakon adaptacije.",
  author: { "@type": "Organization", name: "Pro Clean", url: SITE_URL },
  publisher: { "@type": "Organization", name: "Pro Clean", url: SITE_URL },
  image: abs("/images/photos/izgradnja/ciscenje-nakon-izgradnje-poslije.jpg"),
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Pro Clean", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Čišćenje nakon izgradnje", item: abs("/usluge/izgradnja") },
    { "@type": "ListItem", position: 3, name: "Garderoba Store", item: abs("/reference/garderoba") },
  ],
};

const STATS: Stat[] = [
  { text: "Coffee shop", label: "vrsta prostora" },
  { text: "Nakon adaptacije", label: "faza radova" },
  { text: "Spremno za otvaranje", label: "predano u stanju" },
];

const OPSEG = [
  "Grubo čišćenje nakon završetka građevinskih radova",
  "Stolarija — okviri, šarke, pragovi i klupčice",
  "Skidanje ljepila i zaštitnih folija sa stakala",
  "Uklanjanje naljepnica s novih površina",
  "Poliranje stakala do kristalne čistoće",
  "Dezinfekcija i priprema sanitarnih čvorova",
  "Uklanjanje prašine od bušenja i rezanja",
  "Završni pregled poda, zidova i svih detalja",
];

const PAIRS = [
  { before: "/images/photos/izgradnja/ciscenje-nakon-izgradnje-prije.jpg", after: "/images/photos/izgradnja/ciscenje-nakon-izgradnje-poslije.jpg", label: "Glavni prostor" },
  { before: "/images/photos/izgradnja/ciscenje-novogradnje-prije.jpg", after: "/images/photos/izgradnja/ciscenje-novogradnje-poslije.jpg", label: "Detalj interijera" },
  { before: "/images/photos/izgradnja/ciscenje-nakon-izgradnje-zagreb-1.jpg", after: "/images/photos/izgradnja/ciscenje-sanitarija-nakon-radova.jpg", label: "WC školjka" },
  { before: "/images/photos/izgradnja/ciscenje-nakon-izgradnje-zagreb-2.jpg", after: "/images/photos/izgradnja/ciscenje-gradjevinske-prasine-zagreb.jpg", label: "Kupaonica" },
];

const DODATNE = [
  "/images/photos/izgradnja/ciscenje-nakon-renovacije-zagreb.jpg",
  "/images/photos/izgradnja/ciscenje-nakon-adaptacije-sank.jpg",
  "/images/photos/izgradnja/ciscenje-stana-nakon-izgradnje.jpg",
];

export default function GarderobaReferencePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-b from-[#FAFAF7] via-[#FAFAF7] to-white pt-4 lg:pt-6 pb-14 lg:pb-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            <Link href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Pro Clean</Link>
            <span className="text-gray-300">›</span>
            <Link href="/usluge/izgradnja" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Čišćenje nakon izgradnje</Link>
            <span className="text-gray-300">›</span>
            <span className="text-xs text-gray-500 font-medium">Garderoba Store</span>
          </div>

          <Reveal variant="fade" className="relative rounded-[18px] lg:rounded-[24px] overflow-hidden shadow-xl shadow-black/10">
            <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/8]">
              <Image
                src="/images/photos/izgradnja/ciscenje-nakon-izgradnje-poslije.jpg"
                alt="Coffee shop Garderoba Store nakon završnog čišćenja — Pro Clean Zagreb"
                fill
                priority
                className="object-cover hero-zoom-in"
                sizes="(min-width:1024px) 1000px, 100vw"
              />
            </div>
          </Reveal>

          <Reveal variant="up" delay={120} className="mt-7 max-w-3xl">
            <span className="inline-block bg-[#3B82F6] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
              Čišćenje nakon renovacije
            </span>
            <h1
              className="font-semibold text-[#0A0A0A] text-[30px] sm:text-[40px] lg:text-[52px] leading-[1.05] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Od gradilišta do otvaranja —<br />
              <span className="italic font-normal text-[#3B82F6]">Garderoba Store.</span>
            </h1>
            <p className="text-[15px] lg:text-[17px] text-[#3F3F3F] mt-4 leading-[1.65]">
              Završna priprema coffee shopa nakon adaptacije. Izvođač adaptacije i dizajna: Creato adaptacije i dizajn.
            </p>
          </Reveal>

          <AnimatedStats stats={STATS} />
        </div>
      </section>

      {/* ── O PROJEKTU ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5">
          <Reveal variant="up">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">O projektu</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em] mb-6"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Korak između zadnjeg radnika i prvog gosta
            </h2>
            <div className="space-y-5 text-[15px] lg:text-[16px] text-[#3F3F3F] leading-[1.75]">
              <p>
                Garderoba Store odlučila je otvoriti vlastiti coffee shop unutar svog prostora u Zagrebu.
                Adaptaciju i dizajn interijera preuzeo je <strong>Creato adaptacije i dizajn</strong>, a{" "}
                <strong>Pro Clean</strong> je angažiran za grubo čišćenje i završnu pripremu prostora — onaj
                korak između kraja građevinskih radova i prvog dana rada.
              </p>
              <p>
                Prostor je po završetku adaptacije zahtijevao temeljito čišćenje: prašina od bušenja i rezanja,
                ostaci ljepila i naljepnica na staklima, zaprljana nova stolarija te sanitarni čvorovi koje nitko
                nije dirao dok su trajali radovi.
              </p>
              <p>
                Čistili smo stolariju detaljno — okvire, šarke, pragove i klupčice. Stakla smo ribali od ljepila i
                zaštitnih folija, skidali naljepnice s novih površina i polirali do kristalne čistoće. Sanitarni
                čvorovi su dezinficirani i pripremljeni za upotrebu. Cijeli pod, zidovi i svi detalji pregledani su
                na kraju još jedanput.
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" delay={120} className="mt-10 rounded-[20px] bg-[#FAFAF7] border border-black/5 p-6 lg:p-8">
            <h3
              className="font-semibold text-[#0A0A0A] text-[19px] lg:text-[21px] tracking-tight mb-3"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Zadatak: prostor koji se može otvoriti sutradan
            </h3>
            <p className="text-[15px] text-[#3F3F3F] leading-[1.7]">
              Kod lokala rok nije stvar ponosa nego računa — svaki dan bez gostiju je dan bez prihoda.
              Rezultat je prostor bez ijednog traga gradilišta, s uređenjem koje je Creato pažljivo osmislio i{" "}
              <strong className="text-[#0A0A0A]">koje smo mi jednako pažljivo zaštitili i pripremili.</strong>
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── OPSEG RADOVA ── */}
      <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Opseg radova</p>
          <h2
            className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em] mb-8"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Što je obuhvaćala priprema prostora
          </h2>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
            {OPSEG.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 70} variant="up" className="flex items-start gap-3 text-[14.5px] text-[#3F3F3F] leading-[1.55]">
                <span className="mt-0.5 h-5 w-5 rounded-full bg-[#DBEAFE] text-[#3B82F6] flex items-center justify-center text-[11px] font-bold shrink-0">
                  ✓
                </span>
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── PRIJE / POSLIJE ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Prije i poslije</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Fotografije <span className="italic font-normal text-[#3B82F6]">s projekta.</span>
            </h2>
          </div>
          <Reveal variant="up"><ImageLightbox pairs={PAIRS} extras={DODATNE} /></Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-16 lg:py-20">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2
            className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Otvarate lokal?
          </h2>
          <p className="text-[15px] text-[#3F3F3F] leading-[1.65] mb-8">
            Radimo završno čišćenje nakon adaptacije — kafići, restorani, butici i uredi.
            Dolazimo na uvid i šaljemo ponudu unutar 24 sata.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 bg-[#3B82F6] text-white font-medium px-7 py-4 rounded-full hover:bg-[#2563EB] active:scale-[0.97] transition-all text-[15px] shadow-lg"
            >
              Zatraži besplatnu ponudu
            </Link>
            <a
              href="tel:+385994840416"
              className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 font-medium px-6 py-4 rounded-full hover:border-blue-400 hover:text-[#3B82F6] transition-all text-[14px]"
            >
              099 484 0416
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
