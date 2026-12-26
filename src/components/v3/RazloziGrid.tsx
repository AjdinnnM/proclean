"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

export type Razlog = {
  title: string;
  desc: string;
  icon: ReactNode;
};

const IZLAZ = "cubic-bezier(0.22, 1, 0.36, 1)";
/** Koliko se kartica odmakne u stranu dok ceka. */
const POMAK_PX = 40;
const TRAJANJE_MS = 620;
const RAZMAK_MS = 110;

/**
 * Cetiri razloga koji uklize sa svoje strane.
 *
 * Zasto zaseban dio, a ne `Reveal`: ondje je pomak namjerno 12 px i odgoda
 * ogranicena na 150 ms, jer se stranica prije doimala kao niz skocnih
 * prozora. Tu granicu ne diram — vrijedi za tekst koji se cita u prolazu.
 * Ovdje je gibanje poanta: kartice dolaze s one strane na kojoj stoje, pa
 * se mreza slaze prema sredini.
 *
 * CSS animacije unutar `Reveal`-a krenule bi vec pri ucitavanju jer su djeca
 * uvijek u DOM-u, pa bi do korisnika stigle gotove. Zato vlastiti promatrac.
 *
 * Redoslijed stanja preuzet je iz `Reveal`-a: krece vidljivo, pa se skriva
 * tek nakon hidracije. Tako se sadrzaj cita i bez JavaScripta.
 */
export function RazloziGrid({ razlozi }: { razlozi: Razlog[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [vidljivo, setVidljivo] = useState(true);
  const [hidratirano, setHidratirano] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Tko je iskljucio animacije u sustavu, dobiva gotov prikaz.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const promatrac = new IntersectionObserver(
      (unosi) => {
        unosi.forEach((u) => {
          if (u.isIntersecting) {
            setVidljivo(true);
            promatrac.disconnect();
          } else {
            // Skrivanje tek kad promatrac javi da kartice nisu u vidokrugu —
            // dakle kad je vec dokazao da radi. Tako nista ne bljesne pa nestane.
            setHidratirano(true);
            setVidljivo(false);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -60px 0px" },
    );
    promatrac.observe(el);

    return () => promatrac.disconnect();
  }, []);

  /** Parne kartice stoje lijevo i dolaze slijeva, neparne zdesna. */
  const stil = (i: number): CSSProperties => {
    if (!hidratirano) return {};
    const smjer = i % 2 === 0 ? -POMAK_PX : POMAK_PX;
    return {
      opacity: vidljivo ? 1 : 0,
      transform: vidljivo ? "translate3d(0,0,0)" : `translate3d(${smjer}px,0,0)`,
      transitionProperty: "opacity, transform",
      transitionDuration: `${TRAJANJE_MS}ms`,
      transitionTimingFunction: IZLAZ,
      transitionDelay: `${i * RAZMAK_MS}ms`,
      willChange: "opacity, transform",
    };
  };

  return (
    <div ref={ref} className="grid md:grid-cols-2 gap-5">
      {razlozi.map((r, i) => (
        <div
          key={r.title}
          style={stil(i)}
          className="h-full bg-white rounded-[20px] border border-gray-100 p-7 lg:p-8 transition-shadow hover:shadow-[0_18px_40px_-20px_rgba(59,130,246,0.3)]"
        >
          <span className="h-11 w-11 rounded-[14px] bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center mb-5">
            {r.icon}
          </span>
          <h3
            className="font-semibold text-[#0A0A0A] text-[19px] mb-3 tracking-tight"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            {r.title}
          </h3>
          <p className="text-[14.5px] text-[#3F3F3F] leading-[1.6]">{r.desc}</p>
        </div>
      ))}
    </div>
  );
}
