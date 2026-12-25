import { createBrowserClient } from "@supabase/ssr";

/**
 * Veza s bazom iz preglednika.
 *
 * Koristi javni "anon" kljuc. To je u redu da ga svi vide: sam po sebi
 * ne daje nista, jer pravila u bazi odlucuju sto prijavljeni korisnik
 * smije vidjeti. Vrijednosti poslova radniku ne da ni s ovim kljucem.
 */
export function bazaUPregledniku() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
