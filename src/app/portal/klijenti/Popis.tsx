"use client";

import { useState } from "react";
import Link from "next/link";
import type { Klijent } from "@/lib/portal/podaci";

/**
 * Klijenti, poredani po prometu.
 *
 * Pretraga radi po imenu i po opisu, jer se klijenta jednako cesto
 * trazi po adresi ili broju ponude kao po imenu.
 */
export function Popis({ klijenti }: { klijenti: Klijent[] }) {
  const [upit, setUpit] = useState("");

  const trazeno = upit.trim().toLocaleLowerCase("hr");
  const popis = trazeno
    ? klijenti.filter(
        (k) =>
          k.ime.toLocaleLowerCase("hr").includes(trazeno) ||
          k.opis.toLocaleLowerCase("hr").includes(trazeno),
      )
    : klijenti;

  return (
    <div
      className="flex flex-col gap-3.5 px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
        Klijenti
      </h1>

      <div className="flex h-11 items-center gap-2 rounded-[14px] bg-[var(--p-mute)] px-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--p-sub)" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          aria-label="Traži klijenta"
          placeholder="Traži ime, tvrtku ili adresu"
          value={upit}
          onChange={(e) => setUpit(e.target.value)}
          className="flex-1 bg-transparent text-[17px] text-[var(--p-text)] outline-none"
        />
      </div>

      <div className="flex items-baseline justify-between px-1">
        <span className="text-[13px] font-bold tracking-[0.5px] text-[var(--p-sub)]">
          PO PROMETU
        </span>
        <span className="text-[13px] font-semibold text-[var(--p-sub)]">
          Povezano s Kontaktima
        </span>
      </div>

      {popis.length === 0 ? (
        <div className="rounded-[18px] border-[1.5px] border-dashed border-[var(--p-sub)] px-[18px] py-5">
          <p className="text-base font-bold">Nema pogotka</p>
          <p className="mt-1 text-sm text-[var(--p-sub)]">
            Ništa ne odgovara upitu „{upit}&ldquo;.
          </p>
        </div>
      ) : (
        <div className="flex flex-col overflow-hidden rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)]">
          {popis.map((k, i) => (
            <Link
              key={k.id}
              href="/portal/vise"
              className="flex items-center gap-3 px-4 py-3"
              style={{
                borderBottom:
                  i === popis.length - 1 ? undefined : "1px solid var(--p-line)",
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
              <span className="text-[19px] font-extrabold tabular-nums">
                {k.promet}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
