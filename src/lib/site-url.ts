/**
 * Kanonska domena stranice.
 *
 * ==========================================================================
 *  SELIDBA NA NOVU DOMENU = PROMIJENI SAMO OVU JEDNU LINIJU.
 *  Sve ostalo (canonical, OpenGraph, sitemap, robots, strukturirani podaci,
 *  tekst u podnožju i 301 preusmjeravanja) povlači se odavde samo od sebe.
 * ==========================================================================
 *
 * Prije promjene provjeri da nova domena stvarno radi — ako je upišeš prije
 * nego što DNS proradi, middleware će slati posjetitelje na mrtvu adresu.
 */
export const SITE_URL = "https://www.procleanzg.com";

/**
 * Domena za ispis u tekstu — bez protokola i bez "www.".
 * Koristi se u podnožju, kontaktu i politici privatnosti, gdje
 * "procleanzg.com" izgleda bolje nego "https://www.procleanzg.com".
 */
export const SITE_DOMAIN = SITE_URL.replace(/^https?:\/\/(www\.)?/, "");

/**
 * Sve domene koje su ikad bile naše.
 *
 * Middleware 301-om šalje svaku od njih na SITE_URL, uz čuvanje putanje i
 * upitnika. Kad SITE_URL postane proclean.hr, stare adrese se preusmjeravaju
 * automatski — ništa drugo ne treba dirati.
 *
 * Vercel preview adrese (*.vercel.app) i localhost namjerno NISU na popisu,
 * da se testiranje ne preusmjerava na produkciju.
 */
export const NASE_DOMENE = [
  "procleanzg.com",
  "www.procleanzg.com",
  "proclean.hr",
  "www.proclean.hr",
] as const;

/** Pomoćna funkcija za apsolutni URL: abs("/usluge/garaza") */
export function abs(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
