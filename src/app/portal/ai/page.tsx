import Link from "next/link";

/**
 * AI pomocnik — posao, ponuda, klijent ili ideja iz jedne recenice.
 *
 * Prikazan je primjer razgovora iz dizajna. Mikrofon i unos jos ne
 * rade: za to treba posluzitelj koji pretvori govor u tekst i Claude
 * koji iz njega izvuce klijenta, termin, iznos i podsjetnik.
 *
 * Kartica s rezultatom stoji ovdje namjerno. Hrvatski se prepoznaje
 * dobro, ali imena i brojke zna promasiti, a kriva cijena u ponudi je
 * skup problem — zato se prvo pokaze sto je razumio, pa se sprema.
 */

const PRIMJER =
  "Dodaj posao Jolly AUTOline sutra u 9, traje 4 dana, 2000 eura. Izlog iznutra i izvana, treba platforma. Nabaviti sredstvo za staklo i najam platforme.";

const NABAVITI = ["Sredstvo za staklo", "Najam platforme"];

const PRECICE = ["+ Posao", "+ Klijent", "+ Ideja", "+ Ponuda"];

export default function AiPage() {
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
            poslovi · ponude · klijenti · ideje
          </span>
        </div>

        <span className="w-[70px]" />
      </header>

      <div className="flex flex-col gap-3 px-4 pt-3.5">
        <div className="flex flex-col items-end gap-1 self-end">
          <p className="max-w-[310px] rounded-[20px] rounded-br-md bg-[var(--p-action)] px-3.5 py-2.5 text-base leading-[22px] text-white">
            {PRIMJER}
          </p>
          <span className="text-xs text-[var(--p-sub)]">izgovoreno</span>
        </div>

        <div className="flex w-full max-w-[330px] flex-col gap-2 self-start">
          <p className="text-base leading-[22px]">Dodano u Tjedan i u Kalendar.</p>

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
              {NABAVITI.map((stavka) => (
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
              <Link
                href="/portal/posao/jolly-autoline"
                className="flex h-[46px] items-center justify-center border-r border-[var(--p-line)] text-[15px] font-bold text-[var(--p-blue)]"
              >
                Otvori posao
              </Link>
              <button
                type="button"
                className="h-[46px] bg-transparent text-[15px] font-bold text-[var(--p-blue)]"
              >
                Ispravi
              </button>
            </div>
          </div>
        </div>

        <div className="-mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-1">
          {PRECICE.map((p) => (
            <button
              key={p}
              type="button"
              className="h-[34px] flex-none whitespace-nowrap rounded-[17px] bg-[var(--p-mute)] px-3 text-sm font-semibold text-[var(--p-text)]"
            >
              {p}
            </button>
          ))}
        </div>

        <div className="mt-1 flex items-center gap-2">
          <input
            aria-label="Reci ili napiši AI-ju"
            placeholder="Reci ili napiši…"
            className="h-12 min-w-0 flex-1 rounded-3xl border border-[var(--p-line)] bg-[var(--p-card)] px-3.5 text-base text-[var(--p-text)]"
          />
          <button
            type="button"
            aria-label="Govori"
            className="flex size-12 flex-none items-center justify-center rounded-full bg-[var(--p-action)]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </button>
        </div>

        <p className="px-1 text-[13px] leading-relaxed text-[var(--p-sub)]">
          Ovo je zasad samo izgled. Mikrofon proradi kad se spoji
          pretvaranje govora u tekst i baza u koju se posao sprema.
        </p>
      </div>
    </div>
  );
}
