import Link from "next/link";

/**
 * Postavke — veze s iPhoneom.
 *
 * Dizajn ovdje nema svoj zaslon, pa je slozen iz popisa veza koji
 * stoji u biljeskama uz dizajn. Uz svaku pise posteno u kakvom je
 * stanju, jer dvije od njih na webu nikad nece raditi.
 */

type Stanje = "radi" | "treba" | "nikad";

const BOJE: Record<Stanje, { naziv: string; pozadina: string; boja: string }> = {
  radi: { naziv: "Spremno", pozadina: "rgba(22,163,74,0.12)", boja: "#15803D" },
  treba: { naziv: "Treba složiti", pozadina: "rgba(234,88,12,0.12)", boja: "#C2410C" },
  nikad: { naziv: "Ne može na webu", pozadina: "var(--p-mute)", boja: "var(--p-sub)" },
};

const VEZE: { naziv: string; opis: string; stanje: Stanje }[] = [
  {
    naziv: "Dodano na početni zaslon",
    opis: "Otvara se preko cijelog ekrana, bez Safarijeve trake. Bez ovoga nema ni obavijesti.",
    stanje: "radi",
  },
  {
    naziv: "Push obavijesti",
    opis: "Podsjetnik na zaključanom zaslonu. Traži poslužitelj koji ih šalje u pravo vrijeme.",
    stanje: "treba",
  },
  {
    naziv: "Face ID za ulaz",
    opis: "Preko passkeya. Dolazi zajedno s pravom prijavom i bazom.",
    stanje: "treba",
  },
  {
    naziv: "Upis u iOS Kalendar",
    opis: "Termin se skine i doda u Kalendar. Ne sinkronizira se sam — to Apple ne dopušta web aplikaciji.",
    stanje: "treba",
  },
  {
    naziv: "Spajanje s Kontaktima",
    opis: "Kad te klijent zove, telefon neće pokazati ime iz aplikacije. Web nema pristup imeniku.",
    stanje: "nikad",
  },
  {
    naziv: "Live Activity",
    opis: "Traka na zaključanom zaslonu dok posao traje. Postoji samo u native aplikaciji.",
    stanje: "nikad",
  },
];

export default function PostavkePage() {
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

      <div className="flex flex-col gap-0.5">
        <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
          Postavke
        </h1>
        <p className="text-[15px] text-[var(--p-sub)]">Veze s iPhoneom</p>
      </div>

      <div className="flex flex-col gap-2.5">
        {VEZE.map((v) => {
          const b = BOJE[v.stanje];
          return (
            <div
              key={v.naziv}
              className="flex flex-col gap-1.5 rounded-[18px] border border-[var(--p-line)] bg-[var(--p-card)] px-4 py-3.5"
            >
              <div className="flex items-start justify-between gap-2.5">
                <span className="text-[17px] font-bold">{v.naziv}</span>
                <span
                  className="mt-0.5 flex-none rounded-md px-2.5 py-[3px] text-xs font-bold"
                  style={{ background: b.pozadina, color: b.boja }}
                >
                  {b.naziv}
                </span>
              </div>
              <span className="text-[15px] leading-[21px] text-[var(--p-sub)]">
                {v.opis}
              </span>
            </div>
          );
        })}
      </div>

      <Link
        href="/portal/prijava"
        className="mt-2 flex h-14 items-center justify-center rounded-[18px] bg-[var(--p-mute)] text-[17px] font-bold text-[var(--p-text)]"
      >
        Odjava
      </Link>
    </div>
  );
}
