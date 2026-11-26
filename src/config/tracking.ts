/**
 * Praćenje konverzija — Google Ads + Google Analytics 4.
 *
 * SVE ID-ove i labele upiši OVDJE. Nigdje drugdje u kodu nema brojeva.
 * Upute gdje ih naći su u docs/marketing/pracenje-konverzija.md
 */

/** Google Ads ID računa. Nađeš ga gore desno u Google Adsu, format AW-123456789. */
export const GOOGLE_ADS_ID = "AW-18550352523";

/** GA4 mjerni ID. Već postoji i radi — ne diraj osim ako mijenjaš svojstvo. */
export const GA4_ID = "G-85VEGE6K4X";

/**
 * Labele konverzija iz Google Adsa.
 * Alati → Mjerenje → Konverzije → otvori radnju → "Postavi oznaku sam"
 * Format je uvijek: AW-123456789/AbCdEfGhIj
 */
export const CONVERSION_PHONE    = "AW-18550352523/k75aCNLmlcAdEIvVv41F";
export const CONVERSION_WHATSAPP = "AW-18550352523/jjXRCNXmlcAdEIvVv41F";
export const CONVERSION_EMAIL    = "AW-18550352523/cbwICNjmlcAdEIvVv41F";
export const CONVERSION_FORM     = "AW-18550352523/-hyGCNvmlcAdEIvVv41F";

/** Kontakt podaci koje delegacija prepoznaje u linkovima. */
export const TEL_NUMBER      = "+385994840416";
export const WHATSAPP_NUMBER = "385994840416";
export const EMAIL_ADDRESS   = "proclean.hr@outlook.com";

/**
 * Tag se NE učitava na localhostu.
 *
 * Mjerenjem je utvrđeno da su posjeti s dev servera ulazili u Analytics kao
 * stvarni promet i napuhavali kanal "Direct" (71 sesija, 14 % angažmana).
 *
 * Učitava se na produkciji I na Vercel preview adresama — preview treba da bi
 * se praćenje moglo testirati prije puštanja uživo, a promet na tim adresama
 * je zanemariv.
 */
export const TAG_AKTIVAN = process.env.NODE_ENV === "production";

/** Je li Ads ID stvarno upisan (da ne šaljemo konverzije na placeholder). */
export const ADS_SPREMAN = !GOOGLE_ADS_ID.includes("XXXX");

/** Koliko dana čuvamo gclid i UTM oznake. */
export const ATRIBUCIJA_DANA = 90;
