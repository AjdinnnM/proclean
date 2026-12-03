import { SITE_URL, abs } from "@/lib/site-url";

/**
 * Strukturirani podaci — ono što Google čita, a čovjek ne vidi.
 *
 * Sve na jednom mjestu da se podaci o obrtu ne razilaze po stranicama.
 * Kad se promijeni broj telefona ili radno vrijeme, mijenja se ovdje.
 */

export const TELEFON = "+385994840416";
export const EMAIL = "proclean.hr@outlook.com";

/** Adresa. Ulica je namjerno izostavljena — obrt nema javni ured. */
const ADRESA = {
  "@type": "PostalAddress",
  addressLocality: "Zagreb",
  postalCode: "10000",
  addressCountry: "HR",
} as const;

/** Radno vrijeme u obliku koji Google očekuje. */
const RADNO_VRIJEME = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "20:00",
  },
] as const;

/**
 * Tvrtka. Isti objekt koristi naslovnica i stranice usluga,
 * pa Google svugdje dobiva istu priču o istom poslu.
 */
export const TVRTKA = {
  "@type": "HomeAndConstructionBusiness",
  "@id": `${SITE_URL}/#tvrtka`,
  name: "Pro Clean",
  legalName: "Pro Clean, obrt za usluge",
  description:
    "Profesionalno čišćenje stubišta, garaža, prozora i prostora nakon izgradnje u Zagrebu. Vlastita oprema, ekološka sredstva, R1 račun.",
  url: SITE_URL,
  telephone: TELEFON,
  email: EMAIL,
  address: ADRESA,
  areaServed: { "@type": "City", name: "Zagreb" },
  openingHoursSpecification: RADNO_VRIJEME,
  priceRange: "€€",
  currenciesAccepted: "EUR",
  image: abs("/images/photos/img-2381.jpg"),
  logo: abs("/images/proclean-logo-blue.png"),
  sameAs: ["https://www.instagram.com/proclean_hr/"],
} as const;

/** Popis usluga za naslovnicu — da Google zna što sve radimo. */
const USLUGE: { naziv: string; putanja: string }[] = [
  { naziv: "Čišćenje stubišta", putanja: "/usluge/stubiste" },
  { naziv: "Čišćenje garaža", putanja: "/usluge/garaza" },
  { naziv: "Čišćenje nakon izgradnje", putanja: "/usluge/izgradnja" },
  { naziv: "Pranje prozora", putanja: "/usluge/prozori" },
  { naziv: "Generalno čišćenje poslovnih prostora", putanja: "/usluge/poslovni-prostori" },
  { naziv: "Generalno čišćenje stanova", putanja: "/usluge/generalke" },
  { naziv: "Strojno pranje podova", putanja: "/usluge/strojno" },
];

/** Strukturirani podaci naslovnice. */
export const naslovnicaJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...TVRTKA,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Usluge čišćenja",
        itemListElement: USLUGE.map((u) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: u.naziv, url: abs(u.putanja) },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#stranica`,
      url: SITE_URL,
      name: "Pro Clean",
      inLanguage: "hr-HR",
      publisher: { "@id": `${SITE_URL}/#tvrtka` },
    },
  ],
};

/**
 * Strukturirani podaci za jednu uslugu.
 *
 * Googleu govori što radimo, tko to radi i gdje — isti oblik kao na
 * ostalim stranicama usluga, da se podaci o obrtu nigdje ne razilaze.
 */
export function uslugaJsonLd({
  naziv,
  opis,
  putanja,
}: {
  naziv: string;
  opis: string;
  putanja: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: naziv,
    description: opis,
    url: abs(putanja),
    provider: TVRTKA,
    areaServed: { "@type": "City", name: "Zagreb" },
    offers: {
      "@type": "Offer",
      description: "Cijena po dogovoru — besplatna procjena",
      availability: "https://schema.org/InStock",
    },
  };
}

/**
 * Pretvara popis pitanja sa stranice u FAQPage.
 *
 * Tekst pitanja i odgovora mora biti isti onaj koji posjetitelj vidi —
 * Google traži da se poklapa, inače označavanje odbija.
 */
export function faqJsonLd(pitanja: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pitanja.map((p) => ({
      "@type": "Question",
      name: p.q,
      acceptedAnswer: { "@type": "Answer", text: p.a },
    })),
  };
}
