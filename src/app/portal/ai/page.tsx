"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * AI pomocnik — jedini ulaz za unos.
 *
 * S pocetne se dolazi ovamo umjesto na obrazac u tri koraka. Razlog je
 * iz prakse: u autu je brze izgovoriti recenicu nego proci tri koraka,
 * a ista recenica moze napraviti posao, klijenta, ponudu, podsjetnik
 * ili popis materijala — bez biranja kategorije unaprijed.
 *
 * Primjeri nisu ukras. Dok mikrofon jos ne radi, oni pokazuju sto se
 * sve moze reci; kad proradi, ostaju kao precica.
 */

type Primjer = { sto: string; recenica: string };

const PRIMJERI: Primjer[] = [
  {
    sto: "Novi posao",
    recenica:
      "Dodaj posao Jolly AUTOline sutra u 9, traje 4 dana, 2000 eura, izlog iznutra i izvana",
  },
  {
    sto: "Novi klijent",
    recenica: "Novi klijent Marko Horvat, 099 123 4567, Ilica 25, zgrada 40 stanova",
  },
  {
    sto: "Ponuda",
    recenica: "Napravi ponudu za garažu 1100 m², strojno pranje podova, 750 eura",
  },
  {
    sto: "Podsjetnik",
    recenica: "Podsjeti me da nazovem Sinišu Dadića u ponedjeljak ujutro",
  },
  {
    sto: "Materijal i zadaci",
    recenica:
      "Za posao u Trnju treba sredstvo za odmašćivanje, stroj za podove i dogovoriti rampu",
  },
  {
    sto: "Pomakni termin",
    recenica: "Pomakni Gregorić sa 17 sati na sutra u 10",
  },
  {
    sto: "Bilješka o klijentu",
    recenica: "Armus je jako bitan klijent, dobar odnos, uvijek plaća na vrijeme",
  },
  {
    sto: "Ideja",
    recenica: "Zapiši ideju: widget koji pokazuje koje zgrade su danas na redu",
  },
];

export default function AiPage() {
  const [upit, setUpit] = useState("");
  const [pokusao, setPokusao] = useState(false);

  return (
    <div className="flex flex-col">
      <header
        className="flex items-center justify-between border-b border-[var(--p-line)] px-4 pb-2.5"
        style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
      >
        <Link
          href="/portal"
          className="-ml-1.5 flex h-11 w-[70px] items-center text-[17px] font-medium text-[var(--p-blue)]"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Danas
        </Link>

        <div className="flex flex-col items-center">
          <h1 className="text-[17px] font-bold">AI pomoćnik</h1>
          <span className="text-xs text-[var(--p-sub)]">
            poslovi · klijenti · ponude · podsjetnici
          </span>
        </div>

        <span className="w-[70px]" />
      </header>

      <div className="flex flex-col gap-4 px-4 pt-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-extrabold leading-[29px] tracking-[-0.3px]">
            Što trebaš?
          </h2>
          <p className="text-[15px] leading-[21px] text-[var(--p-sub)]">
            Reci jednom rečenicom. Ne moraš birati kategoriju — razumije
            iz onoga što kažeš.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            aria-label="Reci ili napiši AI-ju"
            placeholder="Reci ili napiši…"
            value={upit}
            onChange={(e) => setUpit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setPokusao(true);
            }}
            className="h-12 min-w-0 flex-1 rounded-3xl border border-[var(--p-line)] bg-[var(--p-card)] px-4 text-base text-[var(--p-text)]"
          />
          <button
            type="button"
            aria-label="Govori"
            onClick={() => setPokusao(true)}
            className="flex size-12 flex-none items-center justify-center rounded-full bg-[var(--p-action)]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </button>
        </div>

        {/*
          Bez ovoga zaslon na enter samo sutne, pa izgleda pokvareno.
          Nije pokvaren — nije jos spojen, i to treba pisati.
        */}
        {pokusao && (
          <div className="flex flex-col gap-1.5 rounded-[16px] border border-[var(--p-line)] bg-[var(--p-mute)] px-4 py-3.5">
            <span className="text-[15px] font-bold">Ovo još ne radi</span>
            <span className="text-[14px] leading-[20px] text-[var(--p-sub)]">
              Rečenica je dobra, ali nema je gdje spremiti ni tko bi je
              razumio. Fale dvije stvari:
            </span>
            <span className="text-[14px] leading-[21px]">
              <strong>1.</strong> baza podataka — da postoji gdje upisati
              <br />
              <strong>2.</strong> Claude — da razumije što si rekao
            </span>
            <span className="text-[14px] leading-[20px] text-[var(--p-sub)]">
              Zaslon je zasad samo izgled, da se vidi kako će raditi.
            </span>
          </div>
        )}

        <section className="flex flex-col gap-2">
          <h3 className="px-1 text-[13px] font-bold tracking-[0.5px] text-[var(--p-sub)]">
            ŠTO SVE MOŽEŠ REĆI
          </h3>

          {PRIMJERI.map((p) => (
            <button
              key={p.sto}
              type="button"
              onClick={() => setUpit(p.recenica)}
              className="flex items-center gap-3 rounded-[16px] border border-[var(--p-line)] bg-[var(--p-card)] px-3.5 py-3 text-left"
            >
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="text-[13px] font-bold text-[var(--p-blue)]">
                  {p.sto}
                </span>
                <span className="text-[15px] leading-[20px]">
                  „{p.recenica}&ldquo;
                </span>
              </span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--p-sub)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          ))}
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="px-1 text-[13px] font-bold tracking-[0.5px] text-[var(--p-sub)]">
            OVAKO IZGLEDA KAD TO NAPRAVI
          </h3>

          <div
            className="overflow-hidden rounded-[18px] border border-[var(--p-line)] bg-[var(--p-card)]"
            style={{ boxShadow: "var(--p-shadow)" }}
          >
            <div className="flex items-center justify-between border-b border-[var(--p-line)] px-4 py-3">
              <div className="flex flex-col">
                <span className="text-base font-bold">Jolly AUTOline d.o.o.</span>
                <span className="text-[13px] text-[var(--p-sub)]">
                  Sutra 9:00 · traje 4 dana
                </span>
              </div>
              <span className="text-[22px] font-extrabold tabular-nums">
                2.000 €
              </span>
            </div>

            <div className="flex flex-col gap-2 px-4 py-3">
              <span className="text-[13px] font-bold text-[var(--p-sub)]">
                NAPOMENA
              </span>
              <span className="text-[15px] leading-[21px]">
                Izlog iznutra i izvana, treba platforma.
              </span>

              <span className="mt-1 text-[13px] font-bold text-[var(--p-sub)]">
                ZA NABAVITI
              </span>
              {["Sredstvo za staklo", "Najam platforme"].map((stavka) => (
                <div key={stavka} className="flex items-center gap-2.5 text-[15px]">
                  <span
                    aria-hidden="true"
                    className="size-5 flex-none rounded-md border-2 border-[var(--p-sub)]"
                  />
                  {stavka}
                </div>
              ))}

              <span className="mt-1 text-[13px] text-[var(--p-sub)]">
                Podsjetnik: danas u 18:00 – pripremiti opremu
              </span>
            </div>

            <div className="grid grid-cols-2 border-t border-[var(--p-line)]">
              <span className="flex h-[46px] items-center justify-center border-r border-[var(--p-line)] text-[15px] font-bold text-[var(--p-blue)]">
                Spremi
              </span>
              <span className="flex h-[46px] items-center justify-center text-[15px] font-bold text-[var(--p-blue)]">
                Ispravi
              </span>
            </div>
          </div>

          <p className="px-1 text-[13px] leading-relaxed text-[var(--p-sub)]">
            Uvijek prvo pokaže što je razumio, pa tek onda sprema.
            Hrvatski se prepoznaje dobro, ali imena i brojke zna
            promašiti — a kriva cijena u ponudi je skup problem.
          </p>
        </section>

        <Link
          href="/portal/novi"
          className="flex items-center justify-center gap-2 rounded-[16px] border-[1.5px] border-dashed border-[var(--p-sub)] px-4 py-3.5 text-[15px] font-bold text-[var(--p-sub)]"
        >
          Ili unesi ručno, u tri koraka
        </Link>

        <p className="px-1 pb-2 text-[13px] leading-relaxed text-[var(--p-sub)]">
          Mikrofon i spremanje još ne rade. Trebaju baza, da se ima gdje
          upisati, i Claude, da razumije rečenicu.
        </p>
      </div>
    </div>
  );
}
