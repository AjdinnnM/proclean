import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { SITE_URL, NASE_DOMENE } from "@/lib/site-url";

const KANONSKI_HOST = new URL(SITE_URL).host;
const STARE = new Set<string>(NASE_DOMENE);

/** Zasloni portala koje smije vidjeti i neprijavljen covjek. */
const OTVORENO = ["/portal/prijava"];

/**
 * Ovo se u Nextu 15 zvalo middleware. U 16 se zove proxy, a stara
 * konvencija javlja upozorenje pri svakom pokretanju.
 *
 * Radi dvije stvari.
 */
export async function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.toLowerCase() ?? "";
  const putanja = request.nextUrl.pathname;

  /* ── 1. Preusmjeravanje sa starih domena ───────────────────────────
   *
   * 301 sa svake nase stare domene na kanonsku, uz cuvanje putanje i
   * upitnika — to Googleu kaze "preselilo se tocno ovdje" i prenosi
   * bodove sa stare adrese.
   *
   * Preview adrese, localhost i sve nepoznato ne diramo.
   */
  if (STARE.has(host) && host !== KANONSKI_HOST) {
    const cilj = new URL(putanja + request.nextUrl.search, SITE_URL);
    return NextResponse.redirect(cilj, 301);
  }

  /* ── 2. Prijava za portal ──────────────────────────────────────────
   *
   * Sve izvan portala preskacemo odmah: marketinska stranica nema
   * prijavu, pa nema razloga za upit prema bazi pri svakom kliku.
   */
  if (!putanja.startsWith("/portal")) {
    return NextResponse.next();
  }

  let odgovor = NextResponse.next({ request });

  const baza = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(novi) {
          for (const { name, value } of novi) {
            request.cookies.set(name, value);
          }
          odgovor = NextResponse.next({ request });
          for (const { name, value, options } of novi) {
            odgovor.cookies.set(name, value, options);
          }
        },
      },
    },
  );

  /*
   * getUser, ne getSession. getSession samo procita kolacic i vjeruje
   * mu; getUser pita Supabase je li potpis stvarno valjan. Kolacic se
   * da krivotvoriti, odgovor posluzitelja ne.
   *
   * Usput ovo i produzuje prijavu, pa radnik ne mora upisivati lozinku
   * svaki put kad otvori aplikaciju.
   */
  const {
    data: { user },
  } = await baza.auth.getUser();

  if (!user && !OTVORENO.includes(putanja)) {
    const prijava = new URL("/portal/prijava", request.url);
    // Da ga nakon prijave vratimo tamo gdje je krenuo.
    if (putanja !== "/portal") prijava.searchParams.set("dalje", putanja);
    return NextResponse.redirect(prijava);
  }

  // Prijavljen covjek na zaslonu za prijavu nema sto traziti.
  if (user && putanja === "/portal/prijava") {
    return NextResponse.redirect(new URL("/portal", request.url));
  }

  return odgovor;
}

export const config = {
  /**
   * Ne diramo statiku, slike ni /api.
   *
   * Statiku zato sto je dovoljno obraditi HTML stranice, a ovako ne
   * usporavamo posluzivanje datoteka.
   *
   * /api zato sto 301 na POST zahtjev smije pretvoriti u GET i baciti
   * sadrzaj — ako netko ima staru karticu otvorenu i posalje obrazac,
   * upit bi se izgubio. Ovako obrazac sa stare domene i dalje stigne.
   */
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images|videos|seo).*)"],
};
