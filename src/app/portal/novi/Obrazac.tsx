"use client";

import { useState } from "react";
import Link from "next/link";
import type { Klijent } from "@/lib/portal/podaci";

/**
 * Novi posao u tri koraka.
 *
 * Dizajn pokazuje samo drugi korak; prvi i treci su slozeni u istom
 * stilu. Unosi se iz auta, pa je svaki korak jedno pitanje i veliki
 * gumbi — nista sto trazi precizno pogadanje prstom.
 */

const USLUGE: [string, string][] = [
  ["stubiste", "Čišćenje stubišta"],
  ["garaza", "Garaža"],
  ["nakon", "Nakon izgradnje"],
  ["prozori", "Pranje prozora"],
  ["generalno", "Generalno čišćenje"],
  ["ured", "Održavanje ureda"],
  ["podovi", "Strojno pranje podova"],
  ["ostalo", "Ostalo"],
];

const KORACI = ["Klijent", "Usluga i cijena", "Termin"];

export function Obrazac({ klijenti }: { klijenti: Klijent[] }) {
  const [korak, setKorak] = useState(1);
  const [klijent, setKlijent] = useState<string | null>(null);
  const [usluga, setUsluga] = useState("nakon");
  const [cijena, setCijena] = useState("");
  const [datum, setDatum] = useState("");
  const [vrijeme, setVrijeme] = useState("");

  const odabrani = klijenti.find((k) => k.id === klijent);
  const moze =
    korak === 1 ? Boolean(klijent) : korak === 2 ? Boolean(cijena) : true;

  return (
    <div
      className="flex min-h-screen flex-col gap-4 px-4 pb-32"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <div className="flex h-11 items-center justify-between">
        <Link href="/portal" className="text-[17px] font-medium text-[var(--p-blue)]">
          Odustani
        </Link>
        <span className="text-[17px] font-bold">Novi posao</span>
        <span className="w-[70px] text-right text-[15px] text-[var(--p-sub)]">
          {korak} / 3
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {KORACI.map((naziv, i) => {
          const broj = i + 1;
          const dosegnut = broj <= korak;
          const gotov = broj < korak;
          return (
            <div key={naziv} className="flex flex-col gap-1.5">
              <span
                className="h-[5px] rounded-full"
                style={{
                  background: dosegnut ? "#2563EB" : "var(--p-mute)",
                }}
              />
              <span
                className="text-[13px]"
                style={{
                  fontWeight: broj === korak ? 700 : 600,
                  color: broj === korak ? "var(--p-text)" : "var(--p-sub)",
                }}
              >
                {naziv}
                {gotov ? " ✓" : ""}
              </span>
            </div>
          );
        })}
      </div>

      {odabrani && korak > 1 && (
        <div className="flex items-center gap-2.5 rounded-2xl border border-[var(--p-line)] bg-[var(--p-card)] px-3.5 py-2.5">
          <div
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-[var(--p-soft)] text-sm font-bold text-[var(--p-blue)]"
          >
            {odabrani.ini}
          </div>
          <span className="text-base font-semibold">{odabrani.ime}</span>
        </div>
      )}

      {korak === 1 && (
        <>
          <h1 className="mt-1 text-2xl font-extrabold leading-[29px] tracking-[-0.3px]">
            Za kojeg klijenta?
          </h1>

          <Link
            href="/portal/ai"
            className="flex items-center gap-2.5 rounded-2xl border-[1.5px] border-dashed border-[var(--p-sub)] px-3.5 py-3"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--p-blue)" aria-hidden="true">
              <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
            </svg>
            <span className="flex flex-col">
              <span className="text-[15px] font-bold">
                Ili reci AI-ju jednom rečenicom
              </span>
              <span className="text-[13px] text-[var(--p-sub)]">
                Klijent, termin, iznos i podsjetnik odjednom
              </span>
            </span>
          </Link>

          <div className="flex flex-col overflow-hidden rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)]">
            {klijenti.map((k, i) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setKlijent(k.id)}
                aria-pressed={klijent === k.id}
                className="flex items-center gap-3 px-4 py-3 text-left"
                style={{
                  background:
                    klijent === k.id ? "var(--p-soft)" : "transparent",
                  borderBottom:
                    i === klijenti.length - 1
                      ? undefined
                      : "1px solid var(--p-line)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="flex size-11 flex-none items-center justify-center rounded-full bg-[var(--p-soft)] text-base font-bold text-[var(--p-blue)]"
                >
                  {k.ini}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-[17px] font-bold">{k.ime}</span>
                  <span className="truncate text-sm text-[var(--p-sub)]">
                    {k.opis}
                  </span>
                </div>
                {klijent === k.id && (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--p-blue)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </>
      )}

      {korak === 2 && (
        <>
          <h1 className="mt-1 text-2xl font-extrabold leading-[29px] tracking-[-0.3px]">
            Koja usluga?
          </h1>

          <div className="grid grid-cols-2 gap-2">
            {USLUGE.map(([id, naziv]) => {
              const on = usluga === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setUsluga(id)}
                  aria-pressed={on}
                  className="h-[54px] rounded-2xl px-3 text-left text-[15px] font-bold leading-[18px]"
                  style={{
                    background: on ? "#2563EB" : "var(--p-card)",
                    color: on ? "#FFFFFF" : "var(--p-text)",
                    border: on ? "0" : "1px solid var(--p-line)",
                  }}
                >
                  {naziv}
                </button>
              );
            })}
          </div>

          <label
            htmlFor="cijena"
            className="mt-1 text-[15px] font-bold text-[var(--p-sub)]"
          >
            Vrijednost posla
          </label>
          <div className="flex h-[68px] items-center gap-2 rounded-[18px] border-2 border-[var(--p-action)] bg-[var(--p-card)] px-[18px]">
            <input
              id="cijena"
              inputMode="decimal"
              value={cijena}
              onChange={(e) => setCijena(e.target.value)}
              placeholder="0"
              className="min-w-0 flex-1 bg-transparent text-[34px] font-extrabold tracking-[-0.8px] text-[var(--p-text)] outline-none"
            />
            <span className="text-[28px] font-extrabold text-[var(--p-sub)]">
              €
            </span>
          </div>
        </>
      )}

      {korak === 3 && (
        <>
          <h1 className="mt-1 text-2xl font-extrabold leading-[29px] tracking-[-0.3px]">
            Kada?
          </h1>

          <div className="flex flex-col gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-[15px] font-bold text-[var(--p-sub)]">
                Datum
              </span>
              <input
                type="date"
                value={datum}
                onChange={(e) => setDatum(e.target.value)}
                className="h-14 rounded-2xl border border-[var(--p-line)] bg-[var(--p-card)] px-4 text-[17px] font-semibold text-[var(--p-text)]"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[15px] font-bold text-[var(--p-sub)]">
                Vrijeme
              </span>
              <input
                type="time"
                value={vrijeme}
                onChange={(e) => setVrijeme(e.target.value)}
                className="h-14 rounded-2xl border border-[var(--p-line)] bg-[var(--p-card)] px-4 text-[17px] font-semibold text-[var(--p-text)]"
              />
            </label>
          </div>

          <div className="rounded-[18px] border-[1.5px] border-dashed border-[var(--p-sub)] p-4">
            <p className="text-base font-bold">Spremanje još ne radi</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--p-sub)]">
              Posao se nema gdje upisati dok nema baze. Do tada ovo služi da
              provjeriš kako se unos ponaša u ruci.
            </p>
          </div>
        </>
      )}

      <div
        className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-[var(--p-line)] bg-[var(--p-nav)] px-4 pt-3 backdrop-blur-xl"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom), 16px)" }}
      >
        <div className="mx-auto flex w-full max-w-[520px] gap-2.5">
          {korak > 1 && (
            <button
              type="button"
              onClick={() => setKorak(korak - 1)}
              className="h-14 w-[110px] flex-none rounded-[18px] bg-[var(--p-mute)] text-[17px] font-bold text-[var(--p-text)]"
            >
              Natrag
            </button>
          )}
          <button
            type="button"
            disabled={!moze}
            onClick={() => korak < 3 && setKorak(korak + 1)}
            className="h-14 flex-1 rounded-[18px] bg-[var(--p-action)] text-[17px] font-bold text-white"
            style={{ opacity: moze ? 1 : 0.4 }}
          >
            {korak === 1
              ? "Dalje – usluga"
              : korak === 2
                ? "Dalje – termin"
                : "Spremi posao"}
          </button>
        </div>
      </div>
    </div>
  );
}
