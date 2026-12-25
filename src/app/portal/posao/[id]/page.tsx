import Link from "next/link";
import { notFound } from "next/navigation";
import { ZadaciLista } from "@/components/portal/ZadaciLista";
import { dohvatiDetalj } from "@/lib/portal/podaci";

export const dynamic = "force-dynamic";

type Ponuda = "poslana" | "prihvacena" | "naplacena";

/**
 * Detalji posla.
 *
 * Gore stoje tri gumba koja se najcesce stisnu — nazovi, navigacija,
 * poruka — pa tek onda brojke i opis. Redak se presuti kad podatka
 * nema, umjesto da pise prazan okvir.
 */

const KORACI: { kljuc: Ponuda; naziv: string }[] = [
  { kljuc: "poslana", naziv: "Poslana" },
  { kljuc: "prihvacena", naziv: "Prihvaćena" },
  { kljuc: "naplacena", naziv: "Naplaćena" },
];

const IKONE = {
  slusalica:
    "M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z",
  strelica: "M3 11l18-8-8 18-2-8-8-2z",
  oblacic: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z",
  kuca: "M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6",
  sat: "M12 7v5l3 2",
  ljudi:
    "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  papir: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h6",
  foto: "M4 8h3l2-3h6l2 3h3v11H4z",
  mikrofon: "M5 11a7 7 0 0 0 14 0M12 18v3",
} as const;

function Ikona({ d, boja = "var(--p-sub)", velicina = 22, debljina = 2 }: {
  d: string;
  boja?: string;
  velicina?: number;
  debljina?: number;
}) {
  return (
    <svg
      width={velicina}
      height={velicina}
      viewBox="0 0 24 24"
      fill="none"
      stroke={boja}
      strokeWidth={debljina}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

function Redak({
  ikona,
  oznaka,
  glavno,
  pomocno,
  akcija,
  zadnji,
}: {
  ikona: React.ReactNode;
  oznaka: string;
  glavno: string;
  pomocno?: string;
  akcija?: { tekst: string; href?: string; prigusen?: boolean };
  zadnji?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3.5 ${zadnji ? "" : "border-b border-[var(--p-line)]"}`}
    >
      {ikona}
      <div className="flex flex-1 flex-col">
        <span className="text-[13px] text-[var(--p-sub)]">{oznaka}</span>
        <span className="text-[17px] font-semibold">{glavno}</span>
        {pomocno && (
          <span className="text-sm text-[var(--p-sub)]">{pomocno}</span>
        )}
      </div>
      {akcija &&
        (akcija.href ? (
          <a
            href={akcija.href}
            className="text-[15px] font-bold text-[var(--p-blue)]"
          >
            {akcija.tekst}
          </a>
        ) : (
          <span
            className={
              akcija.prigusen
                ? "text-[13px] font-semibold text-[var(--p-sub)]"
                : "text-[15px] font-bold text-[var(--p-blue)]"
            }
          >
            {akcija.tekst}
          </span>
        ))}
    </div>
  );
}

export default async function PosaoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const nadeno = await dohvatiDetalj(id);
  if (!nadeno) notFound();

  const { posao, detalj: d } = nadeno;
  const tvrtka = d?.tvrtka ?? posao.ime;
  const osoba = d?.osoba;
  const karte = d?.adresa
    ? `https://maps.apple.com/?q=${encodeURIComponent(d.adresa)}`
    : undefined;

  return (
    <div
      className="flex flex-col gap-3.5 px-4 pb-10"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 16px)" }}
    >
      <Link
        href="/portal"
        className="-ml-1.5 flex h-11 items-center gap-0.5 self-start text-[17px] font-medium text-[var(--p-blue)]"
      >
        <Ikona d="M15 18l-6-6 6-6" boja="currentColor" velicina={26} debljina={2.4} />
        Danas
      </Link>

      <div className="flex items-center gap-3.5">
        <div
          aria-hidden="true"
          className="flex size-14 flex-none items-center justify-center rounded-full bg-[var(--p-soft)] text-xl font-bold text-[var(--p-blue)]"
        >
          {posao.ini}
        </div>
        <div className="flex min-w-0 flex-col">
          <h1 className="text-[26px] font-extrabold leading-[31px] tracking-[-0.4px]">
            {tvrtka}
          </h1>
          {osoba && <p className="text-base text-[var(--p-sub)]">{osoba}</p>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <a
          href={`tel:${posao.telefon}`}
          className="flex h-16 flex-col items-center justify-center gap-1 rounded-[18px] bg-[var(--p-action)] text-sm font-bold text-white"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
            <path d={IKONE.slusalica} />
          </svg>
          Nazovi
        </a>
        <a
          href={karte ?? "#"}
          aria-disabled={karte ? undefined : true}
          className="flex h-16 flex-col items-center justify-center gap-1 rounded-[18px] bg-[var(--p-soft)] text-sm font-bold text-[var(--p-blue)]"
          style={karte ? undefined : { opacity: 0.45, pointerEvents: "none" }}
        >
          <Ikona d={IKONE.strelica} boja="currentColor" debljina={2.2} />
          Navigacija
        </a>
        <a
          href={`sms:${posao.telefon}`}
          className="flex h-16 flex-col items-center justify-center gap-1 rounded-[18px] bg-[var(--p-soft)] text-sm font-bold text-[var(--p-blue)]"
        >
          <Ikona d={IKONE.oblacic} boja="currentColor" debljina={2.2} />
          Poruka
        </a>
      </div>

      <section
        className="flex flex-col gap-3.5 rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)] p-[18px]"
        style={{ boxShadow: "var(--p-shadow)" }}
      >
        <div className="flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-sm text-[var(--p-sub)]">Vrijednost posla</span>
            <span className="text-[40px] font-extrabold leading-[46px] tracking-[-1px] tabular-nums">
              {posao.iznos}
            </span>
          </div>
          {d?.poKvadratu && (
            <span className="pb-1.5 text-sm text-[var(--p-sub)]">
              {d.poKvadratu}
            </span>
          )}
        </div>

        {d?.ponuda && (
          <div className="grid grid-cols-3 gap-1.5">
            {KORACI.map((k, i) => {
              const dosegnut =
                i <= KORACI.findIndex((x) => x.kljuc === d.ponuda);
              return (
                <div key={k.kljuc} className="flex flex-col gap-1.5">
                  <span
                    className="h-1.5 rounded-full"
                    style={{
                      background: dosegnut ? "#2563EB" : "var(--p-mute)",
                    }}
                  />
                  <span
                    className="text-[13px]"
                    style={{
                      fontWeight: dosegnut ? 700 : 600,
                      color: dosegnut ? "var(--p-text)" : "var(--p-sub)",
                    }}
                  >
                    {k.naziv}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {d?.ponudaBiljeska && (
          <p className="text-sm text-[var(--p-sub)]">{d.ponudaBiljeska}</p>
        )}
      </section>

      <section className="flex flex-col rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)]">
        {d?.adresa && (
          <Redak
            ikona={
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--p-sub)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={IKONE.pin} />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
            }
            oznaka="Adresa"
            glavno={d.adresa}
            akcija={{ tekst: "Karte", href: karte }}
          />
        )}
        {d?.usluga && (
          <Redak
            ikona={<Ikona d={IKONE.kuca} />}
            oznaka="Usluga"
            glavno={d.usluga}
            pomocno={d.opseg}
          />
        )}
        <Redak
          ikona={
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--p-sub)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d={IKONE.sat} />
            </svg>
          }
          oznaka="Termin"
          glavno={d?.termin ?? posao.kada}
          pomocno={d?.trajanje}
          akcija={
            d?.uKalendaru
              ? { tekst: "U Kalendaru", prigusen: true }
              : undefined
          }
        />
        {d?.ekipa && (
          <Redak
            ikona={<Ikona d={IKONE.ljudi} />}
            oznaka="Ekipa"
            glavno={d.ekipa.join(", ")}
            akcija={{ tekst: "Promijeni" }}
            zadnji
          />
        )}
      </section>

      {d?.stavke && d.stavke.length > 0 && (
        <ZadaciLista
          pocetne={d.stavke}
          troskovi={d.troskovi}
          ostaje={d.ostaje}
        />
      )}

      <section className="flex flex-col gap-3 rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)] p-4">
        <label htmlFor="biljeske" className="text-[17px] font-bold">
          Bilješke s terena
        </label>
        <textarea
          id="biljeske"
          rows={3}
          placeholder="Npr. ulaz, ključ, parking, što je dogovoreno…"
          className="w-full resize-none rounded-[14px] border border-[var(--p-line)] bg-[var(--p-bg)] px-3.5 py-3 text-base leading-[22px] text-[var(--p-text)]"
        />
        <div className="flex gap-2.5">
          <button
            type="button"
            className="flex h-[50px] flex-1 items-center justify-center gap-2 rounded-[14px] bg-[var(--p-soft)] text-base font-bold text-[var(--p-blue)]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={IKONE.foto} />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
            Dodaj fotografiju
          </button>
          <button
            type="button"
            className="flex h-[50px] w-[92px] flex-none items-center justify-center gap-1.5 rounded-[14px] bg-[var(--p-soft)] text-base font-bold text-[var(--p-blue)]"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d={IKONE.mikrofon} />
            </svg>
            Glas
          </button>
        </div>
        {d?.fotografije && (
          <p className="text-sm text-[var(--p-sub)]">{d.fotografije}</p>
        )}
      </section>

      {d?.povijest && d.povijest.length > 0 && (
        <section className="flex flex-col gap-3.5 rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)] p-4">
          <h2 className="text-[17px] font-bold">Povijest kontakta</h2>
          {d.povijest.map((z) => (
            <div key={z.datum} className="flex gap-3">
              <div
                aria-hidden="true"
                className="flex size-9 flex-none items-center justify-center rounded-full bg-[var(--p-mute)]"
              >
                <Ikona
                  d={z.vrsta === "poziv" ? IKONE.slusalica : IKONE.papir}
                  velicina={18}
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-[13px] font-semibold text-[var(--p-sub)]">
                  {z.datum}
                </span>
                <span className="text-base leading-[21px]">{z.tekst}</span>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
