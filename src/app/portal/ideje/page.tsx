import Link from "next/link";

/**
 * Ideje — biljeznica koju ne vidi nitko osim vlasnika.
 *
 * Sadrzaj je iz dizajna; jedna od ideja je i widget za zgrade, pa
 * stoji ovdje kao podsjetnik na ono sto jos nije napravljeno.
 */

const OZNAKE = {
  posao: { naziv: "Posao", pozadina: "rgba(22,163,74,0.12)", boja: "#15803D" },
  app: { naziv: "Aplikacija", pozadina: "rgba(59,130,246,0.12)", boja: "#1D4ED8" },
  marketing: { naziv: "Marketing", pozadina: "rgba(234,88,12,0.12)", boja: "#C2410C" },
} as const;

const IDEJE = [
  {
    naslov: "Widget za zgrade",
    opis: "Koje zgrade su danas na redu za održavanje, bez otvaranja aplikacije.",
    oznaka: "app",
  },
  {
    naslov: "Referenca uz ponude",
    opis: "Jednostranični PDF sa sličnim projektom, šalje se uz ponudu za zgrade.",
    oznaka: "marketing",
  },
  {
    naslov: "Drugi krug pisama za skladišta",
    opis: "Nazvati one koji se nisu javili na pismo.",
    oznaka: "marketing",
  },
  {
    naslov: "Logaritam u RC Zone Samobor",
    opis: "Dodati na listu skladišta kao S24 i poslati pismo.",
    oznaka: "posao",
  },
] as const;

export default function IdejePage() {
  return (
    <div
      className="flex flex-col gap-3 px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <Link
        href="/portal/vise"
        className="-ml-1.5 flex h-11 items-center self-start text-[17px] font-medium text-[var(--p-blue)]"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" />
        </svg>
        Više
      </Link>

      <div className="flex items-end justify-between">
        <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
          Ideje
        </h1>
        <span className="pb-1.5 text-[15px] text-[var(--p-sub)]">
          Samo za tebe
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {IDEJE.map((i) => {
          const o = OZNAKE[i.oznaka];
          return (
            <div
              key={i.naslov}
              className="flex flex-col gap-1.5 rounded-[18px] border border-[var(--p-line)] bg-[var(--p-card)] px-4 py-3.5"
            >
              <div className="flex items-center justify-between gap-2.5">
                <span className="text-[17px] font-bold">{i.naslov}</span>
                <span
                  className="flex-none rounded-md px-2.5 py-[3px] text-xs font-bold"
                  style={{ background: o.pozadina, color: o.boja }}
                >
                  {o.naziv}
                </span>
              </div>
              <span className="text-[15px] leading-[21px] text-[var(--p-sub)]">
                {i.opis}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-2 flex gap-2">
        <input
          aria-label="Nova ideja"
          placeholder="Zapiši ideju…"
          className="h-[50px] min-w-0 flex-1 rounded-[14px] border border-[var(--p-line)] bg-[var(--p-card)] px-3.5 text-base text-[var(--p-text)]"
        />
        <button
          type="button"
          aria-label="Snimi glasom"
          className="flex size-[50px] flex-none items-center justify-center rounded-[14px] bg-[var(--p-mute)]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--p-text)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3" />
            <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Spremi ideju"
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
