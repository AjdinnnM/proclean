"use client";

import { useState } from "react";
import type { Stavka } from "@/content/portal-demo";

/**
 * "Za ovaj posao" — zadaci, materijal i troskovi.
 *
 * Kvacice su zasad samo u glavi preglednika i nestaju s osvjezavanjem.
 * Spremanje dolazi s bazom; do tada se barem vidi kako se ponasa u ruci.
 */
export function ZadaciLista({
  pocetne,
  troskovi,
  ostaje,
}: {
  pocetne: Stavka[];
  troskovi?: string;
  ostaje?: string;
}) {
  const [stavke, setStavke] = useState(pocetne);
  const gotovo = stavke.filter((s) => s.gotovo).length;

  const prebaci = (id: string) =>
    setStavke((prije) =>
      prije.map((s) => (s.id === id ? { ...s, gotovo: !s.gotovo } : s)),
    );

  return (
    <section className="flex flex-col gap-3 rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)] p-4">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[17px] font-bold">Za ovaj posao</h2>
        <span className="text-sm text-[var(--p-sub)]">
          {gotovo} od {stavke.length} spremno
        </span>
      </div>

      {stavke.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => prebaci(s.id)}
          aria-pressed={s.gotovo}
          className="flex min-h-11 items-center gap-3 bg-transparent p-0 text-left"
        >
          <span
            aria-hidden="true"
            className="flex size-[26px] flex-none items-center justify-center rounded-lg border-2"
            style={{
              borderColor: s.gotovo ? "#2563EB" : "var(--p-sub)",
              background: s.gotovo ? "#2563EB" : "transparent",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke={s.gotovo ? "#ffffff" : "transparent"}
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12l5 5L20 7" />
            </svg>
          </span>

          <span className="flex flex-1 flex-col">
            <span
              className="text-base font-semibold"
              style={{ color: s.gotovo ? "var(--p-sub)" : "var(--p-text)" }}
            >
              {s.naziv}
            </span>
            <span className="text-[13px] text-[var(--p-sub)]">{s.vrsta}</span>
          </span>

          {s.cijena && (
            <span className="text-base font-bold tabular-nums">{s.cijena}</span>
          )}
        </button>
      ))}

      {ostaje && (
        <div className="flex items-center justify-between border-t border-[var(--p-line)] pt-2.5">
          <span className="text-[15px] text-[var(--p-sub)]">
            {troskovi ? `Troškovi ${troskovi} · ostaje` : "Ostaje"}
          </span>
          <span className="text-xl font-extrabold tabular-nums">{ostaje}</span>
        </div>
      )}

      <div className="flex gap-2">
        {["+ Zadatak", "+ Materijal", "+ Trošak"].map((naziv) => (
          <button
            key={naziv}
            type="button"
            className="h-11 flex-1 rounded-xl bg-[var(--p-soft)] text-[15px] font-bold text-[var(--p-blue)]"
          >
            {naziv}
          </button>
        ))}
      </div>
    </section>
  );
}
