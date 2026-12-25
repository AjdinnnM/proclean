"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

export type Korak = {
  n: string;
  title: string;
  icon: ReactNode;
};

const IZLAZ = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Razmak između koraka. Dovoljno da se čita kao tijek, a ne kao uskakanje. */
const RAZMAK_MS = 130;

/**
 * Četiri koraka s tračnicom koja se povlači slijeva nadesno.
 *
 * Zašto zaseban dio, a ne `Reveal` oko svake pločice: `Reveal` namjerno
 * ograničava kaskadu na 150 ms jer se stranica prije doimala kao niz
 * skočnih prozora. Tu granicu ne diram — ovdje je kaskada dio poante, pa
 * ide svojim redom i sporije, da se čita kao tijek.
 *
 * CSS animacije unutar `Reveal`-a krenule bi već pri učitavanju stranice
 * jer su djeca uvijek u DOM-u, pa bi do korisnika stigle gotove. Zato se
 * ovdje gleda presjecanje s vidljivim dijelom.
 *
 * Redoslijed stanja preuzet je iz `Reveal`-a: kreće vidljivo, pa se skriva
 * tek nakon hidracije. Tako je sadržaj čitljiv i bez JavaScripta.
 */
export function ProcessFlow({ koraci }: { koraci: Korak[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [vidljivo, setVidljivo] = useState(true);
  const [hidratirano, setHidratirano] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Tko je isključio animacije u sustavu, dobiva gotov prikaz.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Namjerno bez sigurnosnog roka kakav ima `Reveal`. Ondje rok ima smisla
    // jer se skriva odmah; ovdje se skriva tek kad promatrač javi da koraci
    // nisu u vidokrugu — dakle kad je već dokazao da radi. Rok od 1,4 s bi
    // samo ugasio animaciju svakome tko do sekcije dođe sporije od toga.

    // Skrivanje se događa tek u povratnom pozivu, nikad u tijelu efekta.
    // Tako nema lančanih iscrtavanja, a koraci koji su već u vidokrugu
    // ostaju vidljivi umjesto da bljesnu pa se sakriju.
    const promatrac = new IntersectionObserver(
      (unosi) => {
        unosi.forEach((u) => {
          if (u.isIntersecting) {
            setVidljivo(true);
            promatrac.disconnect();
          } else {
            setHidratirano(true);
            setVidljivo(false);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" },
    );
    promatrac.observe(el);

    return () => promatrac.disconnect();
  }, []);

  /** Bez hidracije nema ni skrivanja ni prijelaza — sve je odmah na mjestu. */
  const tracnica: CSSProperties = hidratirano
    ? {
        transform: vidljivo ? "scaleX(1)" : "scaleX(0)",
        transitionProperty: "transform",
        transitionDuration: "1100ms",
        transitionTimingFunction: IZLAZ,
      }
    : {};

  const plocica = (i: number): CSSProperties =>
    hidratirano
      ? {
          opacity: vidljivo ? 1 : 0,
          transform: vidljivo ? "translate3d(0,0,0)" : "translate3d(0,14px,0)",
          transitionProperty: "opacity, transform",
          transitionDuration: "620ms",
          transitionTimingFunction: IZLAZ,
          transitionDelay: `${i * RAZMAK_MS}ms`,
        }
      : {};

  const krug = (i: number): CSSProperties =>
    hidratirano
      ? {
          transform: vidljivo ? "scale(1)" : "scale(0.9)",
          transitionProperty: "transform",
          transitionDuration: "620ms",
          transitionTimingFunction: IZLAZ,
          transitionDelay: `${i * RAZMAK_MS + 90}ms`,
        }
      : {};

  return (
    <div ref={ref} className="relative">
      {/* Kroz sredinu ikona, iza pločica. Samo na širem ekranu, gdje koraci
          stoje u jednom redu. */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-[48px] hidden h-px w-full origin-left bg-gradient-to-r from-[#BFDBFE] via-[#3B82F6]/45 to-[#BFDBFE] lg:block"
        style={tracnica}
      />

      <div className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {koraci.map((k, i) => (
          <div
            key={k.n}
            className="group relative flex h-full flex-col overflow-hidden rounded-[18px] bg-white px-4 pb-2 pt-6 shadow-[0_2px_14px_-6px_rgba(10,10,10,0.12)] ring-1 ring-black/[0.04] hover:shadow-[0_18px_40px_-18px_rgba(59,130,246,0.35)] hover:ring-[#BFDBFE] sm:px-6 sm:pb-3 sm:pt-7"
            style={plocica(i)}
          >
            <span
              className="relative inline-flex h-10 w-10 items-center justify-center text-[#3B82F6] transition-transform duration-300 group-hover:scale-110"
              style={krug(i)}
            >
              {k.icon}
            </span>

            <h3 className="relative mt-3 text-[14px] font-semibold leading-snug text-[#3B82F6] sm:mt-4 sm:text-[16px]">
              {k.title}
            </h3>

            {/* Broj zatvara pločicu umjesto da lebdi iza teksta — kao u
                predlošku, ali blijed da ne natkrili naslov. */}
            <span
              aria-hidden
              className="relative mt-3 select-none text-[52px] font-bold leading-none text-[#0A0A0A]/[0.13] transition-colors duration-300 group-hover:text-[#3B82F6]/25 sm:text-[64px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              {k.n}
            </span>
          </div>
        ))}

        {/* Strelice stoje u razmacima između stupaca, a ne u pločicama —
            pločice imaju skriveni preljev zbog broja u pozadini, pa bi ih
            odrezale. Kod četiri stupca granice padaju na 25 %, 50 % i 75 %.
            Svaka stigne malo nakon koraka koji slijedi, pa se čita kao tijek.
            Nema ih dok su koraci u dva reda. */}
        {koraci.slice(0, -1).map((k, i) => (
          <span
            key={`strelica-${k.n}`}
            aria-hidden
            className="pointer-events-none absolute top-[36px] z-10 hidden -translate-x-1/2 text-[#3B82F6]/70 lg:block"
            style={{
              left: `${((i + 1) / koraci.length) * 100}%`,
              opacity: vidljivo ? 1 : 0,
              transform: vidljivo
                ? "translate3d(-50%,0,0)"
                : "translate3d(calc(-50% - 6px),0,0)",
              ...(hidratirano
                ? {
                    transitionProperty: "opacity, transform",
                    transitionDuration: "520ms",
                    transitionTimingFunction: IZLAZ,
                    transitionDelay: `${i * RAZMAK_MS + 260}ms`,
                  }
                : {}),
            }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
