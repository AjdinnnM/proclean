import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SITE_URL, NASE_DOMENE } from "@/lib/site-url";

const KANONSKI_HOST = new URL(SITE_URL).host;
const STARE = new Set<string>(NASE_DOMENE);

/**
 * 301 preusmjeravanje sa svake naše stare domene na kanonsku.
 *
 * Primjeri (kad SITE_URL postane https://www.proclean.hr):
 *   www.procleanzg.com/usluge/garaza?utm_source=google
 *     → www.proclean.hr/usluge/garaza?utm_source=google
 *   procleanzg.com/reference/novotel → www.proclean.hr/reference/novotel
 *
 * Putanja i upitnik se čuvaju u cijelosti — to je ono što Googleu govori
 * "ova stranica se preselila točno ovdje" i prenosi bodove sa stare adrese.
 *
 * Dok je SITE_URL još na staroj domeni, jedino što ovo radi jest spajanje
 * procleanzg.com → www.procleanzg.com, što je ionako poželjno.
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase() ?? "";

  // Preview adrese, localhost i sve nepoznato — ne diramo.
  if (!STARE.has(host) || host === KANONSKI_HOST) {
    return NextResponse.next();
  }

  const cilj = new URL(request.nextUrl.pathname + request.nextUrl.search, SITE_URL);
  return NextResponse.redirect(cilj, 301);
}

export const config = {
  /**
   * Ne diramo statiku, slike ni /api.
   *
   * Statiku zato što je dovoljno preusmjeriti HTML stranice, a ovako ne
   * usporavamo posluživanje datoteka.
   *
   * /api zato što 301 na POST zahtjev smije pretvoriti u GET i baciti sadržaj —
   * ako netko ima staru karticu otvorenu i pošalje obrazac, upit bi se izgubio.
   * Ovako obrazac sa stare domene i dalje normalno stigne na mail.
   */
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|videos|seo).*)"],
};
