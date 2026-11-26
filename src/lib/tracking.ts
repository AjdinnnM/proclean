/**
 * Slanje konverzija u Google Ads i događaja u GA4.
 * Sve brojke dolaze iz src/config/tracking.ts.
 */
import {
  ADS_SPREMAN, ATRIBUCIJA_DANA, CONVERSION_EMAIL, CONVERSION_FORM,
  CONVERSION_PHONE, CONVERSION_WHATSAPP,
} from "@/config/tracking";

export type VrstaKonverzije = "phone" | "whatsapp" | "email" | "form";

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window { gtag?: Gtag; dataLayer?: unknown[] }
}

const LABELE: Record<VrstaKonverzije, string> = {
  phone: CONVERSION_PHONE,
  whatsapp: CONVERSION_WHATSAPP,
  email: CONVERSION_EMAIL,
  form: CONVERSION_FORM,
};

/** Naziv GA4 događaja po vrsti. generate_lead je Googleov standardni naziv. */
const GA4_DOGADAJ: Record<VrstaKonverzije, string> = {
  phone: "click_to_call",
  whatsapp: "whatsapp_click",
  email: "email_click",
  form: "generate_lead",
};

/**
 * Šalje konverziju u Google Ads i događaj u GA4 odjednom.
 * Tiho ne radi ništa ako tag nije učitan (npr. na localhostu) ili
 * ako korisnik nije prihvatio kolačiće — to je ispravno ponašanje.
 */
export function trackConversion(vrsta: VrstaKonverzije, dodatno?: Record<string, unknown>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  // GA4 — uvijek, Consent Mode sam odlučuje hoće li proslijediti
  window.gtag("event", GA4_DOGADAJ[vrsta], { ...atribucija(), ...dodatno });

  // Google Ads — samo ako je labela stvarno upisana
  const labela = LABELE[vrsta];
  if (ADS_SPREMAN && labela && !labela.includes("xxxx")) {
    window.gtag("event", "conversion", { send_to: labela, ...dodatno });
  }
}

/* ------------------------------------------------------------------ */
/*  gclid i UTM oznake — čuvamo 90 dana da znamo je li upit s oglasa   */
/* ------------------------------------------------------------------ */

const KLJUC = "pc_atribucija";
const POLJA = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium",
               "utm_campaign", "utm_term", "utm_content"] as const;

export type Atribucija = Partial<Record<(typeof POLJA)[number], string>> & { prvi_posjet?: string };

/** Pročita oznake iz URL-a i spremi ih. Zove se jednom, pri učitavanju. */
export function zapamtiAtribuciju() {
  if (typeof window === "undefined") return;
  try {
    const url = new URLSearchParams(window.location.search);
    const novo: Atribucija = {};
    for (const p of POLJA) {
      const v = url.get(p);
      if (v) novo[p] = v.slice(0, 200);
    }
    if (Object.keys(novo).length === 0) return; // nema novih oznaka, čuvamo stare

    novo.prvi_posjet = new Date().toISOString();
    window.localStorage.setItem(KLJUC, JSON.stringify({
      podaci: novo,
      istek: Date.now() + ATRIBUCIJA_DANA * 24 * 60 * 60 * 1000,
    }));
  } catch { /* privatni prozor ili blokiran localStorage — preskačemo */ }
}

/** Vrati spremljene oznake, ili prazno ako su istekle. */
export function atribucija(): Atribucija {
  if (typeof window === "undefined") return {};
  try {
    const sirovo = window.localStorage.getItem(KLJUC);
    if (!sirovo) return {};
    const { podaci, istek } = JSON.parse(sirovo) as { podaci: Atribucija; istek: number };
    if (Date.now() > istek) { window.localStorage.removeItem(KLJUC); return {}; }
    return podaci ?? {};
  } catch { return {}; }
}
