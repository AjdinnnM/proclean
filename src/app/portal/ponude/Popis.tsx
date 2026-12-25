"use client";

import { useState } from "react";
import Link from "next/link";
import type { Ponuda, VrstaPonude } from "@/lib/portal/podaci";
import { euriBroj as euri } from "@/lib/portal/vrijeme";

/**
 * Ponude — popis, filteri i PDF.
 *
 * Sva tri razdoblja sad stvarno filtriraju po datumu iz baze. Prazno
 * razdoblje pokazuje prazno stanje, sto je posten odgovor — prije je
 * popis bio prazan jer podataka nije ni bilo.
 */

const VRSTE: [VrstaPonude | "sve", string][] = [
  ["sve", "Sve"],
  ["garaza", "Garaže"],
  ["stubiste", "Stubišta"],
  ["ostalo", "Ostalo"],
];

const RAZDOBLJA: [string, string][] = [
  ["tjedan", "Ovaj tjedan"],
  ["mjesec", "Ovaj mjesec"],
  ["prosli", "Prošli mjesec"],
];

export function Popis({ ponude }: { ponude: Ponuda[] }) {
  const [vrsta, setVrsta] = useState<VrstaPonude | "sve">("sve");
  const [razdoblje, setRazdoblje] = useState("mjesec");
  const [upit, setUpit] = useState("");

  const trazeno = upit.trim().toLocaleLowerCase("hr");

  /* Granice razdoblja po zagrebackom danu, da se mjesec ne lomi po UTC-u. */
  const sada = new Date();
  const uZoni = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "Europe/Zagreb" });
  const danas = uZoni(sada);
  const [god, mj] = danas.split("-").map(Number);

  function uRazdoblju(dan: string): boolean {
    if (razdoblje === "mjesec") return dan.startsWith(`${god}-${String(mj).padStart(2, "0")}`);
    if (razdoblje === "prosli") {
      const pg = mj === 1 ? god - 1 : god;
      const pm = mj === 1 ? 12 : mj - 1;
      return dan.startsWith(`${pg}-${String(pm).padStart(2, "0")}`);
    }
    // Tjedan: sedam dana unatrag, ukljucujuci danas.
    const prije = uZoni(new Date(sada.getTime() - 6 * 86_400_000));
    return dan >= prije && dan <= danas;
  }

  const popis = ponude.filter(
    (o) =>
      uRazdoblju(o.dan) &&
      (vrsta === "sve" || o.vrsta === vrsta) &&
      (!trazeno ||
        o.broj.includes(trazeno) ||
        o.klijent.toLocaleLowerCase("hr").includes(trazeno) ||
        o.opis.toLocaleLowerCase("hr").includes(trazeno)),
  );

  const zbroj = popis.reduce((a, o) => a + o.iznos, 0);

  return (
    <div
      className="flex flex-col gap-2.5 px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <div className="flex items-center justify-between">
        <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
          Ponude
        </h1>
        <Link
          href="/portal/ponude/nova"
          className="flex h-11 items-center gap-1.5 rounded-full bg-[var(--p-action)] px-4 text-base font-bold text-white"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
            <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
          </svg>
          Nova s AI
        </Link>
      </div>

      <div className="flex h-11 items-center gap-2 rounded-[14px] bg-[var(--p-mute)] px-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--p-sub)" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          aria-label="Traži ponudu"
          placeholder="Traži broj, klijenta ili adresu"
          value={upit}
          onChange={(e) => setUpit(e.target.value)}
          className="min-w-0 flex-1 bg-transparent text-[17px] text-[var(--p-text)] outline-none"
        />
      </div>

      <div className="flex gap-2">
        {VRSTE.map(([id, naziv]) => {
          const on = vrsta === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setVrsta(id)}
              aria-pressed={on}
              className="h-[38px] rounded-full px-3.5 text-[15px] font-bold"
              style={{
                background: on ? "var(--p-text)" : "var(--p-mute)",
                color: on ? "var(--p-bg)" : "var(--p-text)",
              }}
            >
              {naziv}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 rounded-xl bg-[var(--p-mute)] p-[3px]">
        {RAZDOBLJA.map(([id, naziv]) => {
          const on = razdoblje === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setRazdoblje(id)}
              aria-pressed={on}
              className="h-[34px] rounded-[9px] text-sm font-bold text-[var(--p-text)]"
              style={{
                background: on ? "var(--p-card)" : "transparent",
                boxShadow: on ? "0 1px 3px rgba(10,10,10,0.12)" : "none",
              }}
            >
              {naziv}
            </button>
          );
        })}
      </div>

      <div className="flex justify-between px-1 text-sm text-[var(--p-sub)]">
        <span>{popis.length} ponuda</span>
        {popis.length > 0 && (
          <span className="font-bold text-[var(--p-text)]">
            ukupno {euri(zbroj)}
          </span>
        )}
      </div>

      {popis.length === 0 ? (
        <div className="flex flex-col items-start gap-1.5 rounded-[20px] border-[1.5px] border-dashed border-[var(--p-sub)] px-[18px] py-6">
          <span className="text-[17px] font-bold">
            Nema ponuda za ovaj odabir
          </span>
          <span className="text-[15px] leading-[21px] text-[var(--p-sub)]">
            Napiši AI-ju što trebaš, npr. „garaža 1100 m², strojno pranje, 750
            €&ldquo;, i ponuda je gotova za minutu.
          </span>
          <Link
            href="/portal/ponude/nova"
            className="mt-1.5 text-base font-bold text-[var(--p-blue)]"
          >
            Nova ponuda s AI ›
          </Link>
        </div>
      ) : (
        <div className="flex flex-col overflow-hidden rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)]">
          {popis.map((o, i) => (
            <div
              key={o.broj}
              className="flex items-center gap-3 py-2.5 pl-3.5 pr-2.5"
              style={{
                borderBottom:
                  i === popis.length - 1 ? undefined : "1px solid var(--p-line)",
              }}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="truncate text-base font-bold">
                  {o.klijent}
                </span>
                <span className="truncate text-[13px] text-[var(--p-sub)]">
                  {o.broj} · {o.opis} · {o.datum}
                </span>
              </div>

              <span className="whitespace-nowrap text-[17px] font-extrabold tabular-nums">
                {o.iznos ? euri(o.iznos) : "—"}
              </span>

              <button
                type="button"
                aria-label={`Preuzmi PDF ponude ${o.broj}`}
                className="flex size-11 flex-none flex-col items-center justify-center rounded-xl bg-[var(--p-soft)] text-[10px] font-extrabold text-[var(--p-blue)]"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                </svg>
                PDF
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
