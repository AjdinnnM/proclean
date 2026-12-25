"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Donja navigacija portala — Danas, Ponude, Tjedan, Više.
 *
 * Visina 83 px dolazi iz dizajna, ali se donji rub još produžuje za
 * sigurno podrucje iPhonea, inace bi ikone sjedile na crtici za
 * zatvaranje aplikacije.
 */

const TABOVI = [
  {
    putanja: "/portal",
    naziv: "Danas",
    ikona: "M9 11l2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  },
  {
    putanja: "/portal/ponude",
    naziv: "Ponude",
    ikona: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5",
  },
  {
    putanja: "/portal/tjedan",
    naziv: "Tjedan",
    ikona: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  },
  {
    putanja: "/portal/vise",
    naziv: "Više",
    ikona: "M4 6h16M4 12h16M4 18h16",
  },
] as const;

export function TabBar() {
  const putanja = usePathname();

  /**
   * Zasloni koji se ponasaju kao poseban korak, a ne kao odrediste.
   *
   * Prijava jos nema kamo voditi, a unos posla ima svoj "Odustani" i
   * gumb "Dalje" prilijepljen na dno — navigacija bi ga prekrila.
   */
  const bezNavigacije = ["/portal/prijava", "/portal/novi"];
  if (bezNavigacije.includes(putanja)) return null;

  return (
    <nav
      aria-label="Glavna navigacija"
      className="fixed inset-x-0 bottom-0 z-50 flex border-t border-[var(--p-line)] bg-[var(--p-nav)] px-2 pt-1.5 backdrop-blur-xl"
      style={{ paddingBottom: "max(env(safe-area-inset-bottom), 8px)" }}
    >
      {TABOVI.map((tab) => {
        const aktivan =
          tab.putanja === "/portal"
            ? putanja === "/portal"
            : putanja.startsWith(tab.putanja);

        return (
          <Link
            key={tab.putanja}
            href={tab.putanja}
            aria-current={aktivan ? "page" : undefined}
            className="flex h-[50px] flex-1 flex-col items-center justify-center gap-[3px]"
            style={{ color: aktivan ? "var(--p-blue)" : "var(--p-sub)" }}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={aktivan ? 2.4 : 1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d={tab.ikona} />
            </svg>
            <span className="text-xs font-bold">{tab.naziv}</span>
          </Link>
        );
      })}
    </nav>
  );
}
