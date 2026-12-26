import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GarazaShowcaseProvider, BeforeAfterGrid, WorkGallery } from "@/components/GarazaShowcase";
import { Reveal } from "@/components/Reveal";
import { TypewriterText } from "@/components/v3/TypewriterText";
import { InvesticijaCallout } from "@/components/v3/InvesticijaCallout";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ProcessFlow } from "@/components/v3/ProcessFlow";
import { KORACI } from "@/content/proces-koraka";
import { SITE_URL, abs } from "@/lib/site-url";
import { faqJsonLd } from "@/lib/schema";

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
  { q: "Koliko često treba prati podzemnu garažu?", a: "Za stambene garaže se u praksi najbolje pokaže dvaput godišnje — u proljeće, kad se isperu sol i pijesak nakon zime, i u jesen. Garaže s velikim prometom, poslovne i hotelske, peru se češće." },
  { q: "Čistite li epoksi podove?", a: "Da. Epoksi, beton i keramiku peremo strojem za ribanje s četkom primjerenom podlozi. Ne koristimo visokotlačni perač jer on oštećuje premaz i obojane oznake parkirnih mjesta." },
  { q: "Radite li garaže izvan Zagreba?", a: "Da — Samobor, Zaprešić, Velika Gorica, Sveta Nedelja, Karlovac, Jastrebarsko i okolica. Za veće udaljenosti javite kvadraturu pa vidimo isplati li se dolazak." },
  { q: "Mogu li dobiti R1 račun?", a: "Da. Izdajemo R1 za tvrtke, stambene zajednice i upravitelje zgrada bez naknade." },
];

const RAZLOZI = [
  {
    title: "Higijena, ne kozmetika",
    desc: "Garaža u kojoj se godinama skuplja prašina, lišće i ostaci oko kanti za smeće prestaje biti samo prljava. Postaje ugodno mjesto za insekte i glodavce, a miris vlage se zadrži u hodnicima i dizalu. Redovito pranje im oduzima i hranu i zaklon — prije nego što zatreba deratizacija.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.8 6.6a5.5 5.5 0 0 0-7.8 0L12 7.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 23l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    ),
  },
  {
    title: "Manje kvarova i poplava",
    desc: "Kanalice i rešetke se pune pijeskom i lišćem dok se voda jednog dana ne počne skupljati po podu. Instalacije koje onda stoje u vlazi — razvodne kutije, cijevi, pumpe — kvare se prije vremena, a popravak u garaži nikad nije jeftin. Čišćenje dostupnih odvoda dio je svakog našeg dolaska.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2.7s5.5 5.4 5.5 9.3a5.5 5.5 0 0 1-11 0C6.5 8.1 12 2.7 12 2.7z" />
      </svg>
    ),
  },
  {
    title: "Pod koji traje duže",
    desc: "Pijesak i zimska sol koji ostanu na podu rade kao brusni papir pod gumama. Epoksi premaz se izlizava u tragovima, a beton počinje prašiti i mrviti se oko odvoda. Redovito ribanje skida abraziv prije nego što napravi štetu koja se popravlja samo novim premazom — a to je trošak drugog reda veličine.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m12 3 9 5-9 5-9-5 9-5z" /><path d="m3 13 9 5 9-5" />
      </svg>
    ),
  },
  {
    title: "Dojam cijele zgrade",
    desc: "Garaža je prvo što stanari vide kad dođu doma i zadnje kad odlaze. Čist pod, bez paučine i bez mirisa vlage, mijenja dojam zgrade više nego većina ulaganja u zajedničke prostore — i kod stanara, i kod onih koji dolaze razgledati stan.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m11 3 1.7 4.6L17 9l-4.3 1.4L11 15l-1.7-4.6L5 9l4.3-1.4z" /><path d="M18 14v4" /><path d="M16 16h4" />
      </svg>
    ),
  },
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

      {/* ── ŠTO UKLJUČUJE STROJNO PRANJE GARAŽE ── */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-5">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

            {/* Left — tekst */}
            <Reveal variant="up">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Opseg posla</p>
              <h2 className="font-semibold text-[#0A0A0A] text-[30px] lg:text-[42px] leading-[1.04] tracking-[-0.025em] mb-6" style={{ fontFamily: "var(--font-v3-display)" }}>
                Što uključuje strojno<br />
                <span className="italic font-normal text-[#3B82F6]">pranje garaže.</span>
              </h2>

              <p className="text-[15px] lg:text-[16px] text-[#3F3F3F] leading-[1.7] mb-5">
                Garažni pod skuplja sve što automobili donesu s ceste — pijesak, zimsku sol, prašinu od
                kočnica i tragove guma. Metla to razmaže, ne skine. Stroj za ribanje radi drukčije:
                nanosi sredstvo, četkom ga utrlja u pod i odmah usisa prljavu vodu, pa prostor iza nas
                ostaje suh i prohodan, bez lokvi i bez blata po prilazu.
              </p>
              <p className="text-[15px] lg:text-[16px] text-[#3F3F3F] leading-[1.7] mb-5">
                Jedan dolazak pokriva cijelu garažu, ne samo pod po sredini: rubove uz zidove i stupove
                koje stroj ne doseže radimo ručno, skidamo paučinu s dostupnih instalacija, peremo
                garažna vrata i rešetke te čistimo odvodne kanalice. Čista kanalica je razlog zašto se
                garaža zimi ne pretvara u bazen kad se snijeg s automobila otopi.
              </p>
              <p className="text-[14px] lg:text-[15px] text-[#3F3F3F] leading-[1.7] mb-7">
                Radimo na betonu, epoksi premazu i keramici. Veće podzemne garaže čistimo u sekcijama,
                red po red, pa stanari ne moraju sve automobile iseliti isti dan. Pristup rampi, vodu i
                struju dogovorimo unaprijed s upraviteljem ili predstavnikom suvlasnika — na dan
                čišćenja nema iznenađenja.
              </p>

              <div className="flex flex-wrap gap-3">
                <a href="/kontakt" className="inline-flex items-center gap-2 bg-[#3B82F6] text-white font-medium px-6 py-3.5 rounded-full text-[14px] hover:bg-[#2563EB] active:scale-[0.97] transition-all shadow-[0_0_30px_-10px_rgba(59,130,246,0.6)]">
                  Zatraži ponudu za garažu
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </a>
                <Link href="/usluge/strojno" className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] font-medium px-5 py-3.5 rounded-full text-[14px] border border-black/10 hover:border-[#3B82F6]/40 transition-all">
                  Skladišta i hale
                </Link>
              </div>
            </Reveal>

            {/* Right — popis + napomena */}
            <Reveal variant="up" delay={120}>
              <div className="rounded-[24px] bg-[#FAFAF7] border border-gray-100 p-7 lg:p-9">
                <h3 className="font-semibold text-[#0A0A0A] text-[18px] mb-6" style={{ fontFamily: "var(--font-v3-display)" }}>
                  U svakom dolasku
                </h3>
                <ul className="grid gap-3 mb-8">
                  {[
                    "Strojno metenje i skupljanje krupnog otpada",
                    "Strojno ribanje poda — beton, epoksi, keramika",
                    "Rubovi, kutovi i okolina stupova — ručno",
                    "Uklanjanje paučine s dostupnih instalacija",
                    "Pranje garažnih vrata i rešetki",
                    "Čišćenje dostupnih odvodnih kanalica",
                    "Usisavanje vode — pod ostaje suh",
                    "Rad u sekcijama kad garaža mora ostati u upotrebi",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14px] text-[#0A0A0A]">
                      <span className="mt-0.5 h-5 w-5 rounded-full bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      </span>
                      <span className="font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-[16px] bg-white border border-gray-100 p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 h-6 w-6 rounded-full bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M12 8v5" /><path d="M12 16.5h.01" /><circle cx="12" cy="12" r="9" /></svg>
                    </span>
                    <p className="text-[13.5px] text-[#3F3F3F] leading-[1.6]">
                      <span className="font-semibold text-[#0A0A0A]">Bez visokotlačnog perača.</span>{" "}
                      Jak mlaz skida epoksi premaz i obojane oznake parkirnih mjesta brže nego što ih
                      očisti, a vodu samo rastjera po garaži. Zato ribamo strojem koji vodu odmah pokupi.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>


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

      {/* ── PROCESS ── */}
      <section className="bg-white py-14 lg:py-18">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal className="text-center mb-10 max-w-xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Naš proces</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em]" style={{ fontFamily: "var(--font-v3-display)" }}>
              4 koraka do<br />
              <span className="italic font-normal text-[#3B82F6]">čiste garaže.</span>
            </h2>
          </Reveal>

          <ProcessFlow koraci={KORACI} />
        </div>
      </section>

      {/* ── ZAŠTO REDOVITO ── */}
      <section className="border-y border-black/5 bg-[#FAFAF7] py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5">
          <Reveal className="mb-12 lg:mb-14 max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Održavanje</p>
            <h2 className="font-semibold text-[#0A0A0A] text-[30px] lg:text-[44px] leading-[1.05] tracking-[-0.02em] mb-5" style={{ fontFamily: "var(--font-v3-display)" }}>
              Zašto se garaža pere<br />
              <span className="italic font-normal text-[#3B82F6]">prije nego što se vidi da treba.</span>
            </h2>
            <p className="text-[15px] lg:text-[16px] text-[#3F3F3F] leading-[1.7]">
              Garaža koja se pere dvaput godišnje gotova je za pola vremena one koja se nije prala
              godinama — i ispadne jeftinija po kvadratu. Prljavština koja godinama stoji ulazi u pore
              betona i više se ne skida u jednom prolazu.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-5">
            {RAZLOZI.map((r, i) => (
              <Reveal key={r.title} delay={i * 110} variant="up">
                <div className="h-full bg-white rounded-[20px] border border-gray-100 p-7 lg:p-8">
                  <span className="h-11 w-11 rounded-[14px] bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center mb-5">
                    {r.icon}
                  </span>
                  <h3 className="font-semibold text-[#0A0A0A] text-[19px] mb-3 tracking-tight" style={{ fontFamily: "var(--font-v3-display)" }}>
                    {r.title}
                  </h3>
                  <p className="text-[14px] text-[#3F3F3F] leading-[1.65]">{r.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Oprema i cijena */}
          <Reveal variant="up" delay={160}>
            <div className="mt-12 grid lg:grid-cols-2 gap-5">
              <div className="h-full bg-white rounded-[20px] border border-gray-100 p-7 lg:p-9">
                <h3 className="font-semibold text-[#0A0A0A] text-[19px] mb-4 tracking-tight" style={{ fontFamily: "var(--font-v3-display)" }}>
                  Strojevi su naši
                </h3>
                <p className="text-[14px] text-[#3F3F3F] leading-[1.7] mb-4">
                  Strojeve i sredstva kupujemo, ne iznajmljujemo po potrebi. To znači da dolazimo s
                  opremom koju poznajemo i koja odgovara podlozi — četka za epoksi nije ista kao za goli
                  beton, a kriva kombinacija ostavlja tragove koje poslije nitko ne skida.
                </p>
                <p className="text-[14px] text-[#3F3F3F] leading-[1.7]">
                  Ljudi koji ih voze rade s njima svaki dan. Nema dana izgubljenog na dogovaranje
                  najma, nema dodatne stavke za opremu na računu i nema čekanja ako stroj treba
                  zamijeniti usred posla.
                </p>
              </div>

              <div className="h-full rounded-[20px] border border-[#BFDBFE] bg-[#EFF6FF] p-7 lg:p-9">
                <h3 className="font-semibold text-[#0A0A0A] text-[19px] mb-4 tracking-tight" style={{ fontFamily: "var(--font-v3-display)" }}>
                  Kako se računa cijena
                </h3>
                <p className="text-[14px] text-[#3F3F3F] leading-[1.7] mb-4">
                  Cijena ide po kvadratu i ovisi o dvije stvari: koliko je garaža velika i u kakvom je
                  stanju pod. Veća površina znači nižu cijenu po m², a pod koji se nije prao godinama
                  traži više prolaza strojem pa je skuplji od onog koji se održava.
                </p>
                <p className="text-[14px] text-[#3F3F3F] leading-[1.7] mb-5">
                  Za redovno održavanje — dva ili četiri puta godišnje — cijena po kvadratu je niža nego
                  za jednokratno čišćenje. Stambenim zajednicama i upraviteljima izdajemo R1 račun bez
                  naknade.
                </p>
                <p className="text-[13.5px] text-[#0A0A0A] font-medium leading-[1.6]">
                  Pošaljite kvadraturu, tip poda i par fotografija — ponudu dobivate unutar 24 sata, bez
                  obaveze.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Tipovi garaža — interna poveznica + ključne riječi */}
          <Reveal variant="up" delay={200}>
            <div className="mt-12 rounded-[20px] bg-white border border-gray-100 p-7 lg:p-9">
              <h3 className="font-semibold text-[#0A0A0A] text-[18px] mb-3" style={{ fontFamily: "var(--font-v3-display)" }}>
                Koje garaže peremo
              </h3>
              <p className="text-[14px] text-[#3F3F3F] leading-[1.7] mb-6">
                Podzemne garaže stambenih zgrada i novogradnji, nadzemne i etažne garaže, pojedinačna
                garažna mjesta, garaže poslovnih zgrada i hotela te privatne garaže uz kuću. Za
                skladišta, hale i radionice pogledajte{" "}
                <Link href="/usluge/strojno" className="text-[#3B82F6] font-medium hover:underline">
                  strojno pranje podova
                </Link>
                , a nakon radova u zgradi{" "}
                <Link href="/usluge/izgradnja" className="text-[#3B82F6] font-medium hover:underline">
                  čišćenje nakon izgradnje
                </Link>
                .
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Podzemne garaže",
                  "Nadzemne garaže",
                  "Garažna mjesta",
                  "Epoksi podovi",
                  "Betonski podovi",
                  "Keramika i rampe",
                  "Stambene zajednice",
                  "Upravitelji zgrada",
                  "Hoteli i poslovne zgrade",
                ].map((t) => (
                  <span key={t} className="bg-[#FAFAF7] text-gray-600 text-[13px] font-medium px-4 py-2 rounded-full border border-gray-200">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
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
            Kontaktirajte nas s opisom prostora. Ponudu šaljemo unutar 24 sata.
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
