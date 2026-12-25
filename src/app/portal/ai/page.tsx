"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * AI pomocnik — jedini ulaz za unos.
 *
 * S pocetne se dolazi ovamo umjesto na obrazac u tri koraka: u autu je
 * brze izgovoriti recenicu, a ista recenica moze napraviti posao,
 * klijenta, ponudu, podsjetnik ili popis materijala.
 *
 * Nikad ne sprema odmah. Prvo pokaze sto je razumio, pa covjek potvrdi.
 * Hrvatska imena i brojke se u diktiranju redovito promase, a kriv dan
 * u terminu ili kriva cijena u ponudi su skupi.
 */

type Stavka = {
  naziv: string;
  vrsta: "zadatak" | "materijal" | "trosak" | "oprema";
  cijena_eur: number | null;
};

type Razumio = {
  vrsta: string;
  sazetak: string;
  klijent: string | null;
  osoba: string | null;
  telefon: string | null;
  adresa: string | null;
  usluga: string | null;
  opseg: string | null;
  termin: string | null;
  trajanje_min: number | null;
  vrijednost_eur: number | null;
  biljeska: string | null;
  stavke: Stavka[];
  nejasno: string[];
};

const PRIMJERI: { sto: string; recenica: string }[] = [
  { sto: "Novi posao", recenica: "Dodaj posao Jolly AUTOline sutra u 9, traje 4 sata, 2000 eura, izlog iznutra i izvana" },
  { sto: "Novi klijent", recenica: "Novi klijent Marko Horvat, 099 123 4567, Ilica 25, zgrada 40 stanova" },
  { sto: "Ponuda", recenica: "Napravi ponudu za garažu 1100 m², strojno pranje podova, 750 eura" },
  { sto: "Podsjetnik", recenica: "Podsjeti me da nazovem Sinišu Dadića u ponedjeljak ujutro" },
  { sto: "Materijal i zadaci", recenica: "Za posao u Trnju treba sredstvo za odmašćivanje, stroj za podove i dogovoriti rampu" },
  { sto: "Bilješka o klijentu", recenica: "Armus je jako bitan klijent, dobar odnos, uvijek plaća na vrijeme" },
  { sto: "Ideja", recenica: "Zapiši ideju: widget koji pokazuje koje zgrade su danas na redu" },
];

const NAZIV_VRSTE: Record<string, string> = {
  posao: "Novi posao",
  klijent: "Novi klijent",
  podsjetnik: "Podsjetnik",
  ponuda: "Ponuda",
  biljeska: "Bilješka",
  ideja: "Ideja",
  nejasno: "Nisam siguran",
};

function datumHr(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("hr-HR", {
    weekday: "short",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Zagreb",
  });
}

export default function AiPage() {
  const router = useRouter();
  const [upit, setUpit] = useState("");
  const [radi, setRadi] = useState(false);
  const [sprema, setSprema] = useState(false);
  const [greska, setGreska] = useState<string | null>(null);
  const [razumio, setRazumio] = useState<Razumio | null>(null);

  async function posalji() {
    if (upit.trim().length < 3) return;
    setRadi(true);
    setGreska(null);
    setRazumio(null);

    try {
      const o = await fetch("/api/portal/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recenica: upit }),
      });
      const t = await o.json();
      if (!o.ok) setGreska(t.greska ?? "Nije uspjelo.");
      else setRazumio(t.razumio);
    } catch {
      setGreska("Nema veze s poslužiteljem.");
    }
    setRadi(false);
  }

  async function spremi() {
    if (!razumio) return;
    setSprema(true);
    setGreska(null);

    try {
      const o = await fetch("/api/portal/ai/spremi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ razumio }),
      });
      const t = await o.json();
      if (!o.ok) {
        setGreska(t.greska ?? "Spremanje nije uspjelo.");
        setSprema(false);
        return;
      }
      setUpit("");
      setRazumio(null);
      router.push(t.kamo ?? "/portal");
      router.refresh();
    } catch {
      setGreska("Nema veze s poslužiteljem.");
      setSprema(false);
    }
  }

  /** Redci kartice za potvrdu — prazno se presucuje, ne pise se "—". */
  const redci: [string, string][] = razumio
    ? ([
        ["Klijent", razumio.klijent],
        ["Osoba", razumio.osoba],
        ["Telefon", razumio.telefon],
        ["Adresa", razumio.adresa],
        ["Usluga", razumio.usluga],
        ["Opseg", razumio.opseg],
        ["Termin", razumio.termin ? datumHr(razumio.termin) : null],
        ["Trajanje", razumio.trajanje_min ? `${razumio.trajanje_min} min` : null],
        [
          "Vrijednost",
          razumio.vrijednost_eur !== null
            ? `${razumio.vrijednost_eur.toLocaleString("hr-HR")} €`
            : null,
        ],
        ["Bilješka", razumio.biljeska],
      ].filter(([, v]) => v) as [string, string][])
    : [];

  return (
    <div className="flex flex-col">
      <header
        className="flex items-center justify-between border-b border-[var(--p-line)] px-4 pb-2.5"
        style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
      >
        <Link href="/portal" className="-ml-1.5 flex h-11 w-[70px] items-center text-[17px] font-medium text-[var(--p-blue)]">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
          Danas
        </Link>
        <div className="flex flex-col items-center">
          <h1 className="text-[17px] font-bold">AI pomoćnik</h1>
          <span className="text-xs text-[var(--p-sub)]">poslovi · klijenti · ponude · podsjetnici</span>
        </div>
        <span className="w-[70px]" />
      </header>

      <div className="flex flex-col gap-4 px-4 pt-5">
        {!razumio && (
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold leading-[29px] tracking-[-0.3px]">Što trebaš?</h2>
            <p className="text-[15px] leading-[21px] text-[var(--p-sub)]">
              Reci jednom rečenicom. Ne moraš birati kategoriju.
            </p>
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            aria-label="Reci ili napiši AI-ju"
            placeholder="Reci ili napiši…"
            value={upit}
            disabled={radi || sprema}
            onChange={(e) => setUpit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") posalji();
            }}
            className="h-12 min-w-0 flex-1 rounded-3xl border border-[var(--p-line)] bg-[var(--p-card)] px-4 text-base text-[var(--p-text)] disabled:opacity-60"
          />
          <button
            type="button"
            aria-label="Pošalji"
            onClick={posalji}
            disabled={radi || sprema || upit.trim().length < 3}
            className="flex size-12 flex-none items-center justify-center rounded-full bg-[var(--p-action)] disabled:opacity-50"
          >
            {radi ? (
              <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h13M12 5l7 7-7 7" />
              </svg>
            )}
          </button>
        </div>

        {/*
          Diktiranje na iPhoneu radi preko tipkovnice, ne preko ovog
          zaslona — mikrofon je lijevo od razmaknice.
        */}
        {!razumio && !greska && (
          <p className="px-1 text-[13px] text-[var(--p-sub)]">
            Na iPhoneu stisni mikrofon na tipkovnici i govori.
          </p>
        )}

        {greska && (
          <p role="alert" className="rounded-[14px] bg-[var(--p-late-soft)] px-4 py-3 text-[15px] font-medium text-[var(--p-late-text)]">
            {greska}
          </p>
        )}

        {razumio && (
          <section className="flex flex-col gap-2">
            <h3 className="px-1 text-[13px] font-bold tracking-[0.5px] text-[var(--p-sub)]">
              PROVJERI PRIJE SPREMANJA
            </h3>

            <div className="overflow-hidden rounded-[18px] border border-[var(--p-line)] bg-[var(--p-card)]" style={{ boxShadow: "var(--p-shadow)" }}>
              <div className="flex flex-col gap-1 border-b border-[var(--p-line)] px-4 py-3">
                <span className="text-[13px] font-bold text-[var(--p-blue)]">
                  {NAZIV_VRSTE[razumio.vrsta] ?? razumio.vrsta}
                </span>
                <span className="text-[17px] font-bold leading-[23px]">{razumio.sazetak}</span>
              </div>

              {redci.length > 0 && (
                <dl className="flex flex-col gap-2 px-4 py-3">
                  {redci.map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between gap-3">
                      <dt className="flex-none text-[13px] font-bold text-[var(--p-sub)]">{k}</dt>
                      <dd className="text-right text-[15px] leading-[20px]">{v}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {razumio.stavke.length > 0 && (
                <div className="flex flex-col gap-2 border-t border-[var(--p-line)] px-4 py-3">
                  <span className="text-[13px] font-bold text-[var(--p-sub)]">ZA NAPRAVITI</span>
                  {razumio.stavke.map((s, i) => (
                    <div key={`${s.naziv}-${i}`} className="flex items-center justify-between gap-2.5 text-[15px]">
                      <span className="flex items-center gap-2.5">
                        <span aria-hidden="true" className="size-5 flex-none rounded-md border-2 border-[var(--p-sub)]" />
                        {s.naziv}
                      </span>
                      {s.cijena_eur !== null && (
                        <span className="flex-none tabular-nums text-[var(--p-sub)]">{s.cijena_eur} €</span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {razumio.nejasno.length > 0 && (
                <div className="flex flex-col gap-1 border-t border-[var(--p-line)] bg-[var(--p-mute)] px-4 py-3">
                  <span className="text-[13px] font-bold text-[var(--p-sub)]">NIJE REČENO</span>
                  {razumio.nejasno.map((n) => (
                    <span key={n} className="text-[14px] leading-[19px] text-[var(--p-sub)]">
                      · {n}
                    </span>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 border-t border-[var(--p-line)]">
                <button
                  type="button"
                  onClick={() => setRazumio(null)}
                  disabled={sprema}
                  className="flex h-[50px] items-center justify-center border-r border-[var(--p-line)] text-[15px] font-bold text-[var(--p-blue)] disabled:opacity-50"
                >
                  Ispravi
                </button>
                <button
                  type="button"
                  onClick={spremi}
                  disabled={sprema || razumio.vrsta === "nejasno"}
                  className="flex h-[50px] items-center justify-center text-[15px] font-bold text-[var(--p-blue)] disabled:opacity-50"
                >
                  {sprema ? "Spremam…" : "Spremi"}
                </button>
              </div>
            </div>
          </section>
        )}

        {!razumio && (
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
                  <span className="text-[13px] font-bold text-[var(--p-blue)]">{p.sto}</span>
                  <span className="text-[15px] leading-[20px]">„{p.recenica}&ldquo;</span>
                </span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--p-sub)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            ))}
          </section>
        )}

        {!razumio && (
          <Link
            href="/portal/novi"
            className="flex items-center justify-center gap-2 rounded-[16px] border-[1.5px] border-dashed border-[var(--p-sub)] px-4 py-3.5 text-[15px] font-bold text-[var(--p-sub)]"
          >
            Ili unesi ručno, u tri koraka
          </Link>
        )}
      </div>
    </div>
  );
}
