import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PhotoGallery } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { AnimatedStats, type Stat } from "@/components/v3/AnimatedStats";
import { abs } from "@/lib/site-url";

const HERO = "/images/photos/zf-event/zf-event-terasa-oprana.jpg";

export const metadata: Metadata = {
  title: "Čišćenje na eventu — ZF Aftermarket, test staza Bugatti Rimac | Pro Clean",
  description:
    "Pro Clean je pripremio prostor i održavao čistoću tijekom višednevnog poslovnog eventa za ZF Aftermarket na test stazi Bugatti Rimac — učionice, prijemni prostor, terasa i sanitarije, od pripreme do zadnjeg dana.",
  keywords: [
    "čišćenje eventa",
    "čišćenje na eventu Zagreb",
    "održavanje čistoće tijekom eventa",
    "čišćenje konferencija i seminara",
    "priprema prostora za event",
    "čišćenje poslovnih događanja",
    "čišćenje učionica i dvorana",
    "profesionalno čišćenje poslovnih prostora Zagreb",
    "Bugatti Rimac test staza",
    "ZF Aftermarket",
    "Pro Clean Zagreb",
  ],
  alternates: { canonical: abs("/reference/zf-event-bugatti-rimac") },
  openGraph: {
    title: "Event za ZF Aftermarket na test stazi Bugatti Rimac | Pro Clean",
    description:
      "Priprema prostora prije dolaska gostiju i održavanje čistoće kroz cijelo trajanje višednevnog eventa.",
    url: abs("/reference/zf-event-bugatti-rimac"),
    siteName: "Pro Clean Zagreb",
    locale: "hr_HR",
    type: "article",
    images: [
      {
        url: abs(HERO),
        width: 1200,
        height: 630,
        alt: "Terasa oprana prije početka ZF eventa na test stazi Bugatti Rimac — Pro Clean Zagreb",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Čišćenje i održavanje prostora na višednevnom eventu za ZF Aftermarket — test staza Bugatti Rimac",
  description:
    "Pro Clean je pripremio prostor prvog dana i održavao čistoću kroz cijelo trajanje poslovnog eventa koji je agencija Day Holiday organizirala za ZF Aftermarket na test stazi Bugatti Rimac.",
  author: { "@type": "Organization", name: "Pro Clean", url: abs("/") },
  publisher: { "@type": "Organization", name: "Pro Clean", url: abs("/") },
  image: abs(HERO),
  about: {
    "@type": "Event",
    name: "ZF Aftermarket Tech Days",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    organizer: { "@type": "Organization", name: "Day Holiday" },
    location: {
      "@type": "Place",
      name: "Test staza Bugatti Rimac",
      address: { "@type": "PostalAddress", addressCountry: "HR" },
    },
  },
};

const breadcrumbLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Pro Clean", item: abs("/") },
    { "@type": "ListItem", position: 2, name: "Generalno čišćenje", item: abs("/usluge/poslovni-prostori") },
    { "@type": "ListItem", position: 3, name: "Event za ZF — Bugatti Rimac", item: abs("/reference/zf-event-bugatti-rimac") },
  ],
};

const STATS: Stat[] = [
  { text: "Više dana", label: "trajanje eventa" },
  { text: "Test staza", label: "Bugatti Rimac" },
  { text: "Day Holiday", label: "organizator eventa" },
];

const SCOPE = [
  "Priprema cijelog prostora prije dolaska gostiju",
  "Čišćenje učionica i prezentacijskih prostorija",
  "Priprema prijemnog prostora i registracije",
  "Strojno pranje vanjske terase i prilaza",
  "Održavanje čistoće između grupa i smjena",
  "Redovito čišćenje sanitarnih čvorova tijekom dana",
  "Odvoz i zbrinjavanje otpada kroz cijeli event",
  "Završno čišćenje i predaja prostora nakon eventa",
];

const GALLERY = [
  { src: "/images/photos/zf-event/zf-event-dolazak-rimac.jpg", alt: "Pro Clean ekipa dolazi na test stazu Bugatti Rimac na dan ZF eventa" },
  { src: "/images/photos/zf-event/zf-event-staza-banner.jpg", alt: "Pro Clean djelatnica ispred ZF Tech Days bannera uz test stazu" },
  { src: "/images/photos/zf-event/zf-event-ulaz-welcome.jpg", alt: "Čišćenje ulaznog prostora ispod ZF welcome bannera prije dolaska gostiju" },
  { src: "/images/photos/zf-event/zf-event-ucionica-usisavanje.jpg", alt: "Usisavanje učionice za prezentacije tijekom ZF eventa" },
  { src: "/images/photos/zf-event/zf-event-ucionica-spremna.jpg", alt: "Učionica pripremljena za prezentaciju na ZF Tech Days eventu" },
  { src: "/images/photos/zf-event/zf-event-ucionica-druga.jpg", alt: "Druga prezentacijska prostorija spremna za sudionike eventa" },
  { src: "/images/photos/zf-event/zf-event-registracija.jpg", alt: "Prijemni prostor i registracija sudionika ZF Aftermarket eventa" },
  { src: "/images/photos/zf-event/zf-event-garderoba.jpg", alt: "Garderobni i prijemni prostor pripremljen za goste eventa" },
  { src: "/images/photos/zf-event/zf-event-terasa-oprana.jpg", alt: "Vanjska terasa nakon strojnog pranja, prije otvaranja eventa" },
  { src: "/images/photos/zf-event/zf-event-terasa-staza.jpg", alt: "Oprana terasa s pogledom na test stazu Bugatti Rimac" },
  { src: "/images/photos/zf-event/zf-event-terasa-lounge.jpg", alt: "Lounge prostor na terasi pripremljen za pauze između predavanja" },
  { src: "/images/photos/zf-event/zf-event-terasa-sjedenje.jpg", alt: "Vanjski prostor za sjedenje očišćen i posložen za sudionike" },
  { src: "/images/photos/zf-event/zf-event-sanitarije.jpg", alt: "Sanitarni čvor održavan kroz cijelo trajanje poslovnog eventa" },
  { src: "/images/photos/zf-event/zf-event-zgrada-dan.jpg", alt: "Zgrada na test stazi Bugatti Rimac s ZF zastavama na dan eventa" },
  { src: "/images/photos/zf-event/zf-event-zgrada-vecer.jpg", alt: "Lokacija eventa nakon završetka programa i predaje prostora" },
];

export default function ZfEventPage() {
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
            <Link href="/usluge/poslovni-prostori" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Generalno čišćenje</Link>
            <span className="text-gray-300">›</span>
            <span className="text-xs text-gray-500 font-medium">Event za ZF — Bugatti Rimac</span>
          </div>

          <Reveal variant="fade" className="relative rounded-[18px] lg:rounded-[24px] overflow-hidden shadow-xl shadow-black/10">
            <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/8]">
              <Image
                src={HERO}
                alt="Oprana terasa s pogledom na test stazu Bugatti Rimac prije početka ZF eventa — Pro Clean Zagreb"
                fill
                priority
                className="object-cover hero-zoom-in"
                sizes="(min-width:1024px) 1000px, 100vw"
              />
            </div>
          </Reveal>

          <Reveal variant="up" delay={120} className="mt-7 max-w-3xl">
            <span className="inline-block bg-[#3B82F6] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
              Čišćenje na eventu
            </span>
            <h1
              className="font-semibold text-[#0A0A0A] text-[30px] sm:text-[40px] lg:text-[52px] leading-[1.05] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Event na stazi <span className="whitespace-nowrap">Bugatti Rimac.</span><br />
              <span className="italic font-normal text-[#3B82F6]">Čistoća iza kulisa.</span>
            </h1>
            <p className="text-[15px] lg:text-[17px] text-[#3F3F3F] mt-4 leading-[1.65]">
              Priprema prostora i održavanje čistoće tijekom višednevnog poslovnog eventa za ZF Aftermarket na
              test stazi Bugatti Rimac — od prvog dana priprema do predaje prostora.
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
              Čistoća koja se primijeti tek kad je nema
            </h2>
            <div className="space-y-5 text-[15px] lg:text-[16px] text-[#3F3F3F] leading-[1.75]">
              <p>
                Agencija <strong>Day Holiday</strong> organizirala je višednevni poslovni event za{" "}
                <strong>ZF Aftermarket</strong>, njemačkog proizvođača automobilskih komponenti, na{" "}
                <strong>test stazi Bugatti Rimac</strong>. Pro Clean je bio zadužen za{" "}
                <strong>pripremu prostora prije dolaska gostiju</strong> i za{" "}
                <strong>održavanje čistoće kroz cijelo trajanje eventa</strong>.
              </p>
              <p>
                Prvog dana pripremili smo sve prostore koji su se koristili tijekom događanja —{" "}
                <strong>učionice i prezentacijske prostorije</strong>, prijemni prostor s registracijom,
                garderobu, sanitarne čvorove i <strong>vanjsku terasu</strong> na kojoj su se održavale pauze.
                Terasu i prilaz oprali smo strojno, do tragova koji se vide tek kad sunce padne pod pravim kutom.
              </p>
              <p>
                Nakon pripreme smo ostali na lokaciji i{" "}
                <strong>održavali prostor između svake grupe i svake smjene</strong>, kako bi svaka sljedeća
                grupa sudionika ušla u prostor koji izgleda kao prvog jutra — bez čekanja, bez prekidanja programa.
              </p>
              <p>
                Na poslovnim događanjima čisto okruženje nije detalj —{" "}
                <strong>dio je dojma koji domaćin ostavlja na svoje goste</strong>. Gosti čistoću ne primijete
                kada je sve kako treba; primijete je samo kada nije. Zato naš posao na eventu znači raditi tiho i
                u pozadini, i biti tamo onda kada treba.
              </p>
              <p>
                Organizator eventa već ima dovoljno stvari o kojima mora misliti.{" "}
                <strong>Čistoća ne bi trebala biti jedna od njih.</strong> Zahvaljujemo agenciji Day Holiday na
                povjerenju i na izvrsnoj suradnji tijekom cijelog događanja.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── OPSEG ── */}
      <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Opseg radova</p>
          <h2
            className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em] mb-8"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Što je obuhvaćalo čišćenje na eventu
          </h2>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5">
            {SCOPE.map((item, i) => (
              <Reveal as="li" key={item} delay={i * 70} variant="up" className="flex items-start gap-3 text-[14.5px] text-[#3F3F3F] leading-[1.55]">
                <span className="mt-0.5 h-5 w-5 rounded-full bg-[#DBEAFE] text-[#3B82F6] flex items-center justify-center text-[11px] font-bold shrink-0">✓</span>
                {item}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── VIDEO ── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAFAF7] via-[#EAF1FF] to-white py-16 lg:py-20">
        <div className="relative max-w-5xl mx-auto px-5">
          <div className="text-center max-w-xl mx-auto mb-8">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">S lokacije</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Jutro prije <span className="italic font-normal text-[#3B82F6]">gostiju.</span>
            </h2>
          </div>
          <Reveal variant="up" className="grid grid-cols-2 gap-3 sm:gap-5 max-w-[700px] mx-auto">
            {[
              { src: "/videos/zf-event-video-1.mp4", poster: "/videos/zf-event-video-1-poster.jpg" },
              { src: "/videos/zf-event-video-2.mp4", poster: "/videos/zf-event-video-2-poster.jpg" },
            ].map((v) => (
              <div key={v.src} className="relative aspect-[9/16] rounded-[16px] sm:rounded-[20px] overflow-hidden shadow-xl shadow-[#3B82F6]/15 ring-1 ring-white/60 bg-black">
                <video className="w-full h-full object-cover" src={v.src} poster={v.poster} autoPlay muted loop playsInline preload="metadata" />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── GALERIJA ── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-3">Galerija</p>
            <h2
              className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[36px] leading-[1.1] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Od pripreme do <span className="italic font-normal text-[#3B82F6]">zadnjeg dana.</span>
            </h2>
          </div>
          <Reveal variant="up"><PhotoGallery images={GALLERY} aspect="aspect-[4/3]" /></Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-16 lg:py-20">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2
            className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[40px] leading-[1.05] tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Organizirate event ili konferenciju?
          </h2>
          <p className="text-[15px] text-[#3F3F3F] leading-[1.65] mb-8">
            Preuzimamo pripremu prostora i održavanje čistoće kroz cijelo trajanje događanja — da vi možete misliti
            na program, a ne na prostor.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/kontakt" className="inline-flex items-center justify-center gap-2 bg-[#3B82F6] text-white font-medium px-7 py-4 rounded-full hover:bg-[#2563EB] active:scale-[0.97] transition-all text-[15px] shadow-lg">
              Zatraži besplatnu ponudu
            </Link>
            <a href="tel:+385994840416" className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 text-gray-700 font-medium px-6 py-4 rounded-full hover:border-blue-400 hover:text-[#3B82F6] transition-all text-[14px]">
              099 484 0416
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
