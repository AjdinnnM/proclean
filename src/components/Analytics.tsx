"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TEL_NUMBER, WHATSAPP_NUMBER, EMAIL_ADDRESS } from "@/config/tracking";
import { trackConversion, zapamtiAtribuciju, type VrstaKonverzije } from "@/lib/tracking";

const KLJUC_PRISTANAK = "pc_pristanak";

type Pristanak = "sve" | "nuzni";

function postaviPristanak(izbor: Pristanak) {
  const dano = izbor === "sve" ? "granted" : "denied";
  window.gtag?.("consent", "update", {
    ad_storage: dano,
    analytics_storage: dano,
    ad_user_data: dano,
    ad_personalization: dano,
  });
  try { localStorage.setItem(KLJUC_PRISTANAK, izbor); } catch { /* blokiran localStorage */ }
}

/**
 * Prepoznaje je li kliknuti link kontakt link i koje je vrste.
 * Radi i na gumbima koji se tek kasnije pojave jer sluša na documentu.
 */
function vrstaIzLinka(href: string): VrstaKonverzije | null {
  const h = href.toLowerCase();
  if (h.startsWith("tel:")) {
    const broj = h.replace(/[^\d+]/g, "");
    return broj.includes(TEL_NUMBER.replace("+", "")) ? "phone" : "phone";
  }
  if (h.includes(`wa.me/${WHATSAPP_NUMBER}`) || h.includes("api.whatsapp.com")) return "whatsapp";
  if (h.startsWith("mailto:") && h.includes(EMAIL_ADDRESS.toLowerCase())) return "email";
  return null;
}

export function Analytics() {
  const [prikaziBanner, setPrikaziBanner] = useState(false);
  const putanja = usePathname();

  /**
   * Portal za radnike nije marketinška stranica.
   *
   * Dvoje se ovdje gasi. Traka za kolačiće nema što tražiti u internom
   * alatu i samo pokriva kartice. A hvatanje klikova na tel: brojalo bi
   * svaki naš poziv klijentu kao konverziju iz oglasa — pa bi Google Ads
   * pokazivao da oglasi donose pozive kojih nema.
   */
  const naPortalu = putanja?.startsWith("/portal") ?? false;

  // 1) pristanak + atribucija pri učitavanju
  useEffect(() => {
    if (naPortalu) return;
    zapamtiAtribuciju();
    let spremljeno: string | null = null;
    try { spremljeno = localStorage.getItem(KLJUC_PRISTANAK); } catch { /* ignore */ }
    if (spremljeno === "sve" || spremljeno === "nuzni") {
      postaviPristanak(spremljeno as Pristanak);
    } else {
      setPrikaziBanner(true);
    }
  }, [naPortalu]);

  // 2) centralno hvatanje klikova na tel:, wa.me i mailto:
  useEffect(() => {
    if (naPortalu) return;
    const naKlik = (e: MouseEvent) => {
      const cilj = (e.target as HTMLElement | null)?.closest?.("a[href]");
      if (!cilj) return;
      const href = cilj.getAttribute("href") ?? "";
      const vrsta = vrstaIzLinka(href);
      if (vrsta) trackConversion(vrsta, { link_url: href.slice(0, 120) });
    };
    document.addEventListener("click", naKlik, { capture: true });
    return () => document.removeEventListener("click", naKlik, { capture: true });
  }, [naPortalu]);

  const odluci = (izbor: Pristanak) => { postaviPristanak(izbor); setPrikaziBanner(false); };

  if (naPortalu || !prikaziBanner) return null;

  return (
    <div
      role="dialog"
      aria-label="Postavke kolačića"
      /* Iznad fiksne trake za poziv na mobitelu (72px), a na desktopu
         lijevo da ne prekriva WhatsApp gumb u donjem desnom kutu. */
      className="fixed z-50 bottom-[84px] inset-x-3 lg:bottom-6 lg:left-6 lg:right-auto lg:inset-x-auto lg:max-w-[420px]"
    >
      <div className="bg-white border border-black/10 rounded-[16px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] p-5">
        <p className="text-[13.5px] leading-[1.6] text-[#3F3F3F]">
          Koristimo kolačiće za analitiku i mjerenje učinka oglasa. Nužni kolačići rade uvijek.{" "}
          <Link href="/politika-privatnosti" className="text-[#3B82F6] underline underline-offset-2">
            Politika privatnosti
          </Link>
        </p>
        <div className="mt-4 flex gap-2.5">
          <button
            type="button"
            onClick={() => odluci("sve")}
            className="flex-1 h-11 rounded-full bg-[#3B82F6] text-white font-semibold text-[14px] hover:bg-[#2563EB] active:scale-[0.98] transition-all"
          >
            Prihvati sve
          </button>
          <button
            type="button"
            onClick={() => odluci("nuzni")}
            className="flex-1 h-11 rounded-full border border-gray-200 text-[#3F3F3F] font-medium text-[14px] hover:border-gray-300 active:scale-[0.98] transition-all"
          >
            Samo nužni
          </button>
        </div>
      </div>
    </div>
  );
}
