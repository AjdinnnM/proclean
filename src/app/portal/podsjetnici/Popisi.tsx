"use client";

import { useState } from "react";
import Link from "next/link";
import type {
  Podsjetnik,
  Pismo,
  Radnja,
  Vrsta,
} from "@/lib/portal/podaci";

/**
 * Podsjetnici i pisma.
 *
 * Dva popisa pod jednim prekidacem gore. Podsjetnici su ljudi koje
 * treba nazvati, cuti ili vidjeti; pisma su poslane ponude koje cekaju
 * odgovor. Unos je dolje, nadohvat palca, jer se tu najcesce dopisuje.
 */

const OZNAKE: Record<Vrsta, { naziv: string; pozadina: string; boja: string }> = {
  klijent: { naziv: "Potencijalni klijent", pozadina: "rgba(59,130,246,0.12)", boja: "#1D4ED8" },
  posao: { naziv: "Budući posao", pozadina: "rgba(22,163,74,0.12)", boja: "#15803D" },
  suradnja: { naziv: "Suradnja", pozadina: "rgba(234,88,12,0.12)", boja: "#C2410C" },
  nazvati: { naziv: "Nazvati", pozadina: "rgba(220,38,38,0.12)", boja: "#B91C1C" },
  ceka: { naziv: "Čeka odgovor", pozadina: "var(--p-mute)", boja: "var(--p-sub)" },
  javljeno: { naziv: "Javio se", pozadina: "rgba(22,163,74,0.12)", boja: "#15803D" },
};

const RADNJE: Record<Radnja, string> = {
  nazvati: "Nazvati",
  cuti: "Čuti se s",
  vidjeti: "Vidjeti se s",
};

const SLUSALICA =
  "M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z";

type Stavka = {
  id: string;
  ini: string;
  naslov: string;
  opis: string;
  vrsta: Vrsta;
  kad: string;
  hitno: boolean;
  telefon: string;
  /** Plavi gumb zove odmah; blijedi znaci da jos nije na redu. */
  zoviOdmah: boolean;
};

function Kartica({ s }: { s: Stavka }) {
  const o = OZNAKE[s.vrsta];

  return (
    <div className="flex items-center gap-3 rounded-[18px] border border-[var(--p-line)] bg-[var(--p-card)] py-2.5 pl-3.5 pr-2.5">
      <div
        aria-hidden="true"
        className="flex size-11 flex-none items-center justify-center rounded-full text-[15px] font-bold"
        style={{ background: o.pozadina, color: o.boja }}
      >
        {s.ini}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
        <span className="truncate text-base font-bold">{s.naslov}</span>
        <span className="truncate text-sm text-[var(--p-sub)]">{s.opis}</span>
        <div className="flex items-center gap-1.5">
          <span
            className="whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-bold"
            style={{ background: o.pozadina, color: o.boja }}
          >
            {o.naziv}
          </span>
          <span
            className="whitespace-nowrap text-[13px] font-bold"
            style={{ color: s.hitno ? "#B91C1C" : "var(--p-sub)" }}
          >
            {s.kad}
          </span>
        </div>
      </div>

      <a
        href={`tel:${s.telefon}`}
        aria-label={`Nazovi: ${s.naslov}`}
        className="flex size-12 flex-none items-center justify-center rounded-full"
        style={{
          background: s.zoviOdmah ? "#2563EB" : "var(--p-soft)",
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill={s.zoviOdmah ? "#ffffff" : "var(--p-blue)"}
          aria-hidden="true"
        >
          <path d={SLUSALICA} />
        </svg>
      </a>
    </div>
  );
}

export function Popisi({
  podsjetnici,
  pisma: svaPisma,
}: {
  podsjetnici: Podsjetnik[];
  pisma: Pismo[];
}) {
  const [nacin, setNacin] = useState<"podsjetnici" | "pisma">("podsjetnici");
  const [filtar, setFiltar] = useState("sve");
  const [filtarPisma, setFiltarPisma] = useState("sve");

  const pisma = nacin === "pisma";

  const stavkePodsjetnika: Stavka[] = podsjetnici.filter(
    (p) => filtar === "sve" || p.radnja === filtar,
  ).map((p) => ({
    id: p.id,
    ini: p.ini,
    naslov: `${RADNJE[p.radnja]} ${p.ime}`,
    opis: p.opis,
    vrsta: p.vrsta,
    kad: p.kad,
    hitno: p.hitno,
    telefon: p.telefon,
    zoviOdmah: true,
  }));

  const stavkePisama: Stavka[] = svaPisma.filter(
    (p) =>
      filtarPisma === "sve" || p.status === filtarPisma,
  ).map((p) => ({
    id: p.id,
    ini: p.ini,
    naslov: p.ime,
    opis: p.opis,
    vrsta: p.status,
    kad: p.kad,
    hitno: false,
    telefon: p.telefon,
    zoviOdmah: p.status === "nazvati",
  }));

  const stavke = pisma ? stavkePisama : stavkePodsjetnika;
  const prazno = stavke.length === 0;

  const poslano = svaPisma.length;
  const nazvatiBroj = svaPisma.filter((p) => p.status === "nazvati").length;
  const javljenoBroj = svaPisma.filter((p) => p.status === "javljeno").length;

  const filteri: [string, string][] = pisma
    ? [
        ["sve", `Sve ${poslano}`],
        ["nazvati", `Nazvati ${nazvatiBroj}`],
        ["ceka", `Čeka ${svaPisma.filter((p) => p.status === "ceka").length}`],
        ["javljeno", "Javljeno 0"],
      ]
    : [
        ["sve", "Sve"],
        ["nazvati", "Nazvati"],
        ["cuti", "Čuti se"],
        ["vidjeti", "Vidjeti se"],
      ];

  const aktivan = pisma ? filtarPisma : filtar;
  const postavi = pisma ? setFiltarPisma : setFiltar;

  return (
    <div
      className="flex flex-col gap-2.5 px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 16px)" }}
    >
      <div className="flex items-center justify-between">
        <Link
          href="/portal"
          className="-ml-1.5 flex h-11 items-center text-[17px] font-medium text-[var(--p-blue)]"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Danas
        </Link>

        <div className="grid w-[220px] grid-cols-2 rounded-xl bg-[var(--p-mute)] p-[3px]">
          {([["podsjetnici", "Podsjetnici"], ["pisma", "Pisma"]] as const).map(
            ([id, naziv]) => {
              const on = nacin === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setNacin(id)}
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
            },
          )}
        </div>
      </div>

      <div className="flex items-end justify-between">
        <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
          {pisma ? "Pisma" : "Podsjetnici"}
        </h1>
        <span className="pb-1.5 text-[15px] text-[var(--p-sub)]">
          {pisma
            ? `${poslano} poslano · ${javljenoBroj} javljeno`
            : `${podsjetnici.length} otvoreno`}
        </span>
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {filteri.map(([id, naziv]) => {
          const on = aktivan === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => postavi(id)}
              aria-pressed={on}
              className="h-[38px] flex-none whitespace-nowrap rounded-full px-3.5 text-[15px] font-bold"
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

      {prazno && (
        <div className="flex flex-col gap-1 rounded-[18px] border-[1.5px] border-dashed border-[var(--p-sub)] px-[18px] py-5">
          <span className="text-base font-bold">Još se nitko nije javio</span>
          <span className="text-sm text-[var(--p-sub)]">
            Kad se netko javi, otvori njegovo pismo i označi „Javio se&ldquo;.
          </span>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        {stavke.map((s) => (
          <Kartica key={s.id} s={s} />
        ))}
      </div>

      {/* Unos stoji na dnu popisa, ne zalijepljen, da ne pokriva kartice
          kad se na malom ekranu otvori tipkovnica. */}
      <div className="mt-2 flex gap-2">
        <input
          aria-label="Novi podsjetnik"
          placeholder={
            pisma
              ? "Npr. Dalibor se javio, zove u siječnju"
              : "Npr. nazvati Sinišu, TRI D, ponedjeljak"
          }
          className="h-[50px] min-w-0 flex-1 rounded-[14px] border border-[var(--p-line)] bg-[var(--p-card)] px-3.5 text-base text-[var(--p-text)]"
        />
        <button
          type="button"
          aria-label="Dodaj podsjetnik"
          className="flex size-[50px] flex-none items-center justify-center rounded-[14px] bg-[var(--p-action)]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
    </div>
  );
}
