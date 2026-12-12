import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ImageLightbox } from "@/components/ImageLightbox";
import { PhotoGallery } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { AnimatedStats, type Stat } from "@/components/v3/AnimatedStats";
import { abs } from "@/lib/site-url";
import { faqJsonLd, uslugaJsonLd, TVRTKA } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Generalno čišćenje stanova Zagreb — Pro Clean",
  description:
    "Jednokratno dubinsko čišćenje stana ili kuće u Zagrebu — kuhinja, kupaonica, prozori, podovi i svi kutevi koje redovito čišćenje preskoči. Pred blagdane, useljenje ili iseljenje. 099 484 0416.",
  keywords: [
    "generalno čišćenje stanova Zagreb",
    "generalno čišćenje stana",
    "dubinsko čišćenje stana Zagreb",
    "čišćenje stana Zagreb",
    "čišćenje kuće Zagreb",
    "čišćenje stana pred blagdane",
    "čišćenje prije useljenja",
    "čišćenje nakon iseljenja",
    "spremačica Zagreb",
    "Pro Clean Zagreb",
  ],
  alternates: { canonical: abs("/usluge/generalke") },
  openGraph: {
    title: "Generalno čišćenje stanova Zagreb — Pro Clean",
    description:
      "Jednokratno dubinsko čišćenje stana ili kuće u Zagrebu. Dolazimo s vlastitom opremom i sredstvima.",
    url: abs("/usluge/generalke"),
    siteName: "Pro Clean Zagreb",
    locale: "hr_HR",
    type: "website",
    images: [{ url: abs("/images/photos/stanovi/generalno-ciscenje-stana-zagreb.jpg"), width: 1200, height: 630, alt: "Generalno čišćenje stana — Pro Clean Zagreb" }],
  },
};

const jsonLd = uslugaJsonLd({
  naziv: "Generalno čišćenje stanova Zagreb",
  opis:
    "Jednokratno dubinsko čišćenje stanova i kuća u Zagrebu — kuhinja, kupaonica, prozori, podovi, stolarija i detalji koje redovito čišćenje preskoči.",
  putanja: "/usluge/generalke",
});

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Pro Clean", item: TVRTKA.url },
    { "@type": "ListItem", position: 2, name: "Generalno čišćenje stanova", item: abs("/usluge/generalke") },
  ],
};

const STATS: Stat[] = [
  { value: 50, suffix: "–70 m²", label: "stan za 3–5 sati" },
  { value: 24, suffix: " h", label: "odgovor na upit" },
  { text: "Naša oprema", label: "i sredstva" },
];

/** Kada ljudi zovu. Blagdani su namjerno prvi — tada je potražnja najveća. */
const PRILIKE = [
  {
    title: "Pred blagdane",
    desc: "Dolazi rodbina, a vi biste radije pekli nego ribali kupaonicu. Dođemo na vrijeme i prostor dočeka goste čist do zadnjeg kuta.",
  },
  {
    title: "Prije useljenja",
    desc: "Prazan stan se čisti brže, temeljitije i jeftinije nego pun. Useljavate u prostor koji je stvarno čist, ne samo pospremljen.",
  },
  {
    title: "Nakon iseljenja",
    desc: "Predaja stana vlasniku ili agenciji. Čistimo do razine na kojoj nema rasprave oko jamčevine.",
  },
  {
    title: "Proljetno čišćenje",
    desc: "Jednom godišnje ono što se cijelu godinu odgađa — iza namještaja, iznad ormara, rešetke, ventilacija.",
  },
  {
    title: "Nakon radova u stanu",
    desc: "Sitna adaptacija, bojanje ili zamjena poda ostave prašinu posvuda. Skidamo je, uključujući i onu koju ne vidite.",
  },
  {
    title: "Prije prodaje ili najma",
    desc: "Čist stan se bolje fotografira i brže iznajmi. Prvi dojam na razgledu odlučuje više nego što mislite.",
  },
];

/** Što ulazi u cijenu — ljudi to traže prije nego pitaju koliko košta. */
const OPSEG = [
  "Kuhinja — radne ploče, pločice, napa, vanjština elemenata",
  "Pećnica, hladnjak i mikrovalna iznutra (po dogovoru)",
  "Kupaonica — kamenac s pločica, tuš-kabine i armatura",
  "WC, umivaonici i sve sanitarije do sjaja",
  "Prozori s obje strane, okviri i klupčice",
  "Podovi — usisavanje i pranje, strojno gdje ima smisla",
  "Stolarija — vrata, kvake, dovratnici, utičnice",
  "Prašina s visina — ormari, police, rasvjeta, rešetke",
  "Radijatori, ventilacija i mjesta iza namještaja",
];

const PROCES = [
  { n: "01", title: "Recite nam kvadraturu", desc: "Javite veličinu stana i što vam je najvažnije. Za veće prostore ili zapuštene slučajeve dolazimo besplatno na uvid." },
  { n: "02", title: "Dogovorimo termin", desc: "Radimo i vikendom. Ne morate biti doma — mnogi klijenti nam ostave ključ ili šifru." },
  { n: "03", title: "Čistimo odozgo prema dolje", desc: "Prvo visine i prašina, zatim površine, na kraju podovi. Obrnutim redom bi se pod dvaput prljao." },
  { n: "04", title: "Prolazimo zajedno", desc: "Prođemo kroz prostor s vama i otklonimo svaku primjedbu prije odlaska. Prostor predajemo čist i zaključan." },
];

const FAQ = [
  {
    q: "Koliko košta generalno čišćenje stana?",
    a: "Cijena ovisi o kvadraturi i stanju prostora. Za prosječan stan od 50–70 m² računajte 3–5 sati rada s jednim djelatnikom, odnosno 2–3 sata s dvoje. Javite kvadraturu i šaljemo konkretnu ponudu unutar 24 sata, bez obveze.",
  },
  {
    q: "Trebam li biti doma za vrijeme čišćenja?",
    a: "Ne morate. Mnogi klijenti nam ostave ključ ili šifru i mi odradimo sve dok su na poslu. Prostor predajemo čist i zaključan.",
  },
  {
    q: "Što trebam pripremiti?",
    a: "Samo slobodan pristup. Dolazimo s vlastitom opremom i sredstvima. Pomaže ako s podova maknete krupne stvari — tada je čišćenje brže, a vi plaćate manje.",
  },
  {
    q: "Čistite li pećnicu i hladnjak iznutra?",
    a: "Da, po dogovoru. To su poslovi koji traju pa ih odvojeno dogovaramo kako bismo vam dali točnu cijenu, bez naknadnih iznenađenja.",
  },
  {
    q: "Koliko unaprijed se treba javiti?",
    a: "U pravilu termin dogovorimo unutar 7 dana. Pred blagdane se termini popune ranije, pa se tada javite nekoliko tjedana prije.",
  },
  {
    q: "Radite li i kuće, ne samo stanove?",
    a: "Da. Kuće, stanove i apartmane za najam. Za veće objekte dolazimo na besplatan uvid i procjenu.",
  },
];

/**
 * Galerija čeka prave fotografije.
 *
 * Namjerno je prazna — nemamo nijednu vlastitu fotografiju generalnog
 * čišćenja stana, a stavljanje tuđeg ili nevezanog prostora na stranicu
 * koja prodaje baš tu uslugu bilo bi zavaravanje. Čim fotke stignu,
 * upiši ih ovdje i sekcija se pojavi sama.
 */
const PAROVI = [
  { before: "/images/photos/stanovi/stan-tus-kabina-prije.jpg", after: "/images/photos/stanovi/stan-tus-kabina-poslije.jpg", label: "Tuš kabina" },
  { before: "/images/photos/stanovi/stan-umivaonik-prije.jpg", after: "/images/photos/stanovi/stan-umivaonik-poslije.jpg", label: "Umivaonik i radna ploča" },
  { before: "/images/photos/stanovi/stan-prag-vrata-prije.jpg", after: "/images/photos/stanovi/stan-prag-vrata-poslije.jpg", label: "Prag balkonskih vrata" },
  { before: "/images/photos/stanovi/stan-kvaka-prije.jpg", after: "/images/photos/stanovi/stan-kvaka-poslije.jpg", label: "Kvaka" },
];

const GALERIJA: { src: string; alt: string }[] = [
  { src: "/images/photos/stanovi/ciscenje-tus-kabine-stan.jpg", alt: "Pro Clean pere staklo tuš kabine pri generalnom čišćenju stana" },
  { src: "/images/photos/stanovi/ciscenje-kupaonice-stan-zagreb.jpg", alt: "Očišćena kupaonica s mramornim pločicama nakon generalnog čišćenja stana u Zagrebu" },
  { src: "/images/photos/stanovi/generalno-ciscenje-kupaonice.jpg", alt: "Kupaonica nakon generalnog čišćenja — tuš, WC i umivaonik bez kamenca" },
  { src: "/images/photos/stanovi/ciscenje-kade-stan.jpg", alt: "Očišćena kada i pločice nakon dubinskog čišćenja stana" },
  { src: "/images/photos/stanovi/ciscenje-sanitarija-stan.jpg", alt: "Sanitarije nakon generalnog čišćenja stana u Zagrebu" },
  { src: "/images/photos/stanovi/ciscenje-tusa-i-wc-a.jpg", alt: "Tuš kabina i WC školjka nakon generalnog čišćenja" },
  { src: "/images/photos/stanovi/ciscenje-wc-skoljke-stan.jpg", alt: "WC školjka očišćena i dezinficirana nakon generalnog čišćenja stana" },
];

export default function GeneralkePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }} />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-b from-[#FAFAF7] via-[#FAFAF7] to-white pt-4 lg:pt-6 pb-14 lg:pb-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            <Link href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Pro Clean</Link>
            <span className="text-gray-300">›</span>
            <span className="text-xs text-gray-500 font-medium">Generalno čišćenje stanova</span>
          </div>

          <Reveal variant="fade" className="relative rounded-[18px] lg:rounded-[24px] overflow-hidden shadow-xl shadow-black/10">
            <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/8]">
              <Image
                src="/images/photos/stanovi/generalno-ciscenje-stana-zagreb.jpg"
                alt="Pro Clean čisti rasvjetu pri generalnom čišćenju stana u Zagrebu"
                fill
                priority
                className="object-cover hero-zoom-in"
                sizes="(min-width:1024px) 1000px, 100vw"
              />
            </div>
          </Reveal>

          <Reveal variant="up" delay={120} className="mt-7 max-w-3xl">
            <span className="inline-block bg-[#3B82F6] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
              Jednokratno dubinsko čišćenje
            </span>
            <h1
              className="font-semibold text-[#0A0A0A] text-[30px] sm:text-[40px] lg:text-[52px] leading-[1.05] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Generalno čišćenje<br />
              <span className="italic font-normal text-[#3B82F6]">stanova i kuća.</span>
            </h1>
            <p className="text-[15px] lg:text-[17px] text-[#3F3F3F] mt-4 leading-[1.65]">
              Kuhinja, kupaonica, prozori, podovi i svi kutevi koje redovito čišćenje preskoči.
              Dolazimo s vlastitom opremom i sredstvima — vi ne trebate pripremiti ništa.
            </p>
          </Reveal>

          <AnimatedStats stats={STATS} />
        </div>
      </section>

      {/* ── KADA SE ZOVE ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <Reveal variant="up" className="max-w-2xl mb-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Kada se zove</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Jednom godišnje, ili kad<br />
              <span className="italic font-normal text-[#3B82F6]">dođe prilika.</span>
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRILIKE.map((p, i) => (
              <Reveal key={p.title} delay={i * 60} variant="up">
                <div className="h-full bg-[#FAFAF7] border border-black/5 rounded-[20px] p-6">
                  <h3
                    className="font-semibold text-[#0A0A0A] text-[17px] mb-2 tracking-tight"
                    style={{ fontFamily: "var(--font-v3-display)" }}
                  >
                    {p.title}
                  </h3>
                  <p className="text-[14px] text-[#6B7280] leading-[1.6]">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPSEG ── */}
      <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Što je uključeno</p>
          <h2
            className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em] mb-8"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Sve što obuhvaća generalka
          </h2>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
            {OPSEG.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 60} variant="up" className="flex items-start gap-3 text-[14.5px] text-[#3F3F3F] leading-[1.55]">
                <span className="mt-0.5 h-5 w-5 rounded-full bg-[#DBEAFE] text-[#3B82F6] flex items-center justify-center text-[11px] font-bold shrink-0">
                  ✓
                </span>
                {item}
              </Reveal>
            ))}
          </ul>

          <Reveal variant="up" delay={120} className="mt-10 rounded-[20px] bg-white border border-black/5 p-6 lg:p-8">
            <h3
              className="font-semibold text-[#0A0A0A] text-[19px] lg:text-[21px] tracking-tight mb-3"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Generalno nije isto što i redovito
            </h3>
            <p className="text-[15px] text-[#3F3F3F] leading-[1.7]">
              Redovito čišćenje održava ono što se vidi. <strong className="text-[#0A0A0A]">Generalno ide u ono što se ne vidi</strong> —
              kamenac koji se godinama taložio, masnoća iza nape, prašina iznad ormara i iza radijatora.
              Zato traje dulje i radi se jednom godišnje, a ne svaki tjedan.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── PROCES ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-5">
          <Reveal variant="up" className="text-center max-w-xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Kako ide</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Od poziva do <span className="italic font-normal text-[#3B82F6]">predaje ključa.</span>
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-5">
            {PROCES.map((s, i) => (
              <Reveal key={s.n} delay={i * 70} variant="up">
                <div className="h-full bg-[#FAFAF7] border border-black/5 rounded-[20px] p-6">
                  <span
                    className="text-[13px] tabular-nums text-[#3B82F6] font-semibold"
                    style={{ fontFamily: "var(--font-v3-display)" }}
                  >
                    {s.n}
                  </span>
                  <h3
                    className="font-semibold text-[#0A0A0A] text-[17px] mt-2 mb-2 tracking-tight"
                    style={{ fontFamily: "var(--font-v3-display)" }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-[14px] text-[#6B7280] leading-[1.6]">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRIJE I POSLIJE ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Prije i poslije</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Ista kupaonica, <span className="italic font-normal text-[#3B82F6]">isti dan.</span>
            </h2>
            <p className="text-[15px] text-[#3F3F3F] leading-[1.65] mt-4">
              Kamenac, masnoća i naslage koje obično čišćenje ne skida. Povuci klizač da vidiš razliku.
            </p>
          </div>
          <Reveal variant="up"><ImageLightbox pairs={PAROVI} extras={[]} /></Reveal>
        </div>
      </section>

      {/* ── GALERIJA — prikazuje se tek kad ima fotografija ── */}
      {GALERIJA.length > 0 && (
        <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-16 lg:py-20">
          <div className="max-w-5xl mx-auto px-5">
            <div className="text-center max-w-xl mx-auto mb-10">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Galerija</p>
              <h2
                className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em]"
                style={{ fontFamily: "var(--font-v3-display)" }}
              >
                Iz naših <span className="italic font-normal text-[#3B82F6]">stanova.</span>
              </h2>
            </div>
            <Reveal variant="up"><PhotoGallery images={GALERIJA} aspect="aspect-[4/3]" /></Reveal>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-16 lg:py-20">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2
            className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Recite kvadraturu,<br />
            <span className="italic font-normal text-[#3B82F6]">mi šaljemo cijenu.</span>
          </h2>
          <p className="text-[15px] text-[#3F3F3F] leading-[1.65] mb-8">
            Ponuda stiže unutar 24 sata, bez obveze. Pred blagdane se termini popune ranije — javite se na vrijeme.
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

      {/* ── FAQ ── */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5">
          <Reveal className="text-center mb-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">FAQ</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Često postavljana pitanja
            </h2>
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
            <h2 className="font-semibold text-[#0A0A0A] text-2xl mb-2" style={{ fontFamily: "var(--font-v3-display)" }}>
              Radimo u cijelom Zagrebu i okolici
            </h2>
            <p className="text-gray-400 text-sm mb-7">Zagreb i okolica: Samobor, Karlovac, Zaprešić, Jastrebarsko, Lučko i šire.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Trešnjevka", "Maksimir", "Centar", "Dubrava", "Novi Zagreb", "Sesvete", "Črnomerec", "Špansko", "Stenjevec", "Peščenica", "Podsljeme", "Velika Gorica", "Samobor", "Zaprešić", "Karlovac", "Lučko", "Jastrebarsko", "Sveta Nedelja", "Bregana"].map((a) => (
                <span key={a} className="bg-white text-gray-600 text-sm font-medium px-4 py-2 rounded-full border border-gray-200 shadow-sm">{a}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
