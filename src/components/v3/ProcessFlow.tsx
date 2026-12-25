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
        className="pointer-events-none absolute left-0 top-[50px] hidden h-px w-full origin-left bg-gradient-to-r from-[#BFDBFE] via-[#3B82F6]/45 to-[#BFDBFE] lg:block"
        style={tracnica}
      />

      <div className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {koraci.map((k, i) => (
          <div
            key={k.n}
            className="group relative h-full overflow-hidden rounded-[18px] bg-[#FAFAF7] px-4 py-6 hover:bg-white hover:shadow-[0_14px_34px_-16px_rgba(59,130,246,0.3)] sm:px-5 sm:py-7"
            style={plocica(i)}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-3 right-1 select-none text-[64px] font-bold leading-none text-[#3B82F6]/[0.07] transition-colors duration-300 group-hover:text-[#3B82F6]/[0.14] sm:text-[78px]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              {k.n}
            </span>

            <span
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#3B82F6] shadow-sm ring-1 ring-black/5 group-hover:bg-[#3B82F6] group-hover:text-white"
              style={krug(i)}
            >
              {k.icon}
            </span>

            <h3 className="relative mt-4 text-[14px] font-semibold leading-snug text-[#0A0A0A] sm:text-[15.5px]">
              {k.title}
            </h3>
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
            className="pointer-events-none absolute top-[42px] z-10 hidden -translate-x-1/2 text-[#3B82F6] lg:block"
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
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
