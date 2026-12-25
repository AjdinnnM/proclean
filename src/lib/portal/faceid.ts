import { createClient } from "@supabase/supabase-js";

/**
 * Zajednicko za Face ID / Touch ID prijavu.
 *
 * Passkey je par kljuceva. Privatni nikad ne napusta Secure Enclave
 * telefona i otkljucava ga lice ili prst; posluzitelj drzi samo javni i
 * njime provjerava potpis. Zato lozinka nikad ne putuje — niti postoji
 * nesto sto bi se dalo ukrasti s posluzitelja i iskoristiti drugdje.
 */

export const NAZIV = "Pro Clean portal";

/**
 * Domena na koju je passkey vezan. Mora se tocno poklopiti s onom u
 * pregledniku, inace potpis ne prolazi — to je cijela zastita od
 * lazne stranice koja bi glumila nasu.
 */
export function domena(zahtjev: Request): string {
  return new URL(zahtjev.url).hostname;
}

export function izvor(zahtjev: Request): string {
  const u = new URL(zahtjev.url);
  return `${u.protocol}//${u.host}`;
}

/** Ime kolacica u kojem cuva izazov izmedu dva koraka. */
export const KOLACIC_UPIS = "pc_izazov_upis";
export const KOLACIC_PRIJAVA = "pc_izazov_prijava";

/**
 * Veza sa sluzbenim kljucem. Treba samo na dva mjesta: za upis
 * vjerodajnice (prije nego korisnik ima sesiju) i za izdavanje sesije
 * nakon sto je potpis provjeren.
 */
export function bazaSluzbeno() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}

export function nedostajuPostavke(): boolean {
  return !process.env.SUPABASE_SERVICE_ROLE_KEY;
}
