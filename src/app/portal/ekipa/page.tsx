import { dohvatiEkipu, type StanjeRadnika } from "@/lib/portal/podaci";

export const dynamic = "force-dynamic";

/**
 * Ekipa — tko je gdje danas.
 *
 * Dolje stoji podsjetnik na pravilo iz dizajna: radnik vidi svoje
 * poslove i adrese, ali ne i cijene.
 */

const STANJA: Record<
  StanjeRadnika,
  { naziv: string; pozadina: string; boja: string; tocka: string }
> = {
  posao: { naziv: "Na poslu", pozadina: "rgba(22,163,74,0.12)", boja: "#15803D", tocka: "#16A34A" },
  voznja: { naziv: "U vožnji", pozadina: "rgba(59,130,246,0.12)", boja: "#1D4ED8", tocka: "#2563EB" },
  slobodan: { naziv: "Slobodan", pozadina: "var(--p-mute)", boja: "var(--p-sub)", tocka: "var(--p-sub)" },
};

const SLUSALICA =
  "M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z";

export default async function EkipaPage() {
  const ekipa = await dohvatiEkipu();

  return (
    <div
      className="flex flex-col gap-3.5 px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <div className="flex flex-col gap-0.5">
        <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
          Ekipa
        </h1>
        <p className="text-[15px] text-[var(--p-sub)]">Tko je gdje danas</p>
      </div>

      <div className="flex flex-col gap-2.5">
        {ekipa.map((r) => {
          const s = STANJA[r.stanje];
          return (
            <div
              key={r.id}
              className="flex flex-col gap-2.5 rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)] px-4 py-3.5"
            >
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="flex size-11 flex-none items-center justify-center rounded-full bg-[var(--p-mute)] text-base font-bold text-[var(--p-sub)]"
                >
                  {r.ini}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="text-[17px] font-bold">{r.ime}</span>
                  <span className="text-sm text-[var(--p-sub)]">{r.gdje}</span>
                </div>
                <a
                  href={`tel:${r.telefon}`}
                  aria-label={`Nazovi: ${r.ime}`}
                  className="flex size-12 flex-none items-center justify-center rounded-full bg-[var(--p-soft)]"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--p-blue)" aria-hidden="true">
                    <path d={SLUSALICA} />
                  </svg>
                </a>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold"
                  style={{ background: s.pozadina, color: s.boja }}
                >
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full"
                    style={{ background: s.tocka }}
                  />
                  {s.naziv}
                </span>
                <span className="text-sm text-[var(--p-sub)]">{r.vrijeme}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-1 rounded-[20px] border-[1.5px] border-dashed border-[var(--p-sub)] p-4">
        <span className="text-base font-bold">Dodaj radnika</span>
        <span className="text-sm leading-relaxed text-[var(--p-sub)]">
          Svaki radnik dobije svoj račun i Face ID. Vidi samo svoje poslove i
          adrese, bez cijena.
        </span>
      </div>
    </div>
  );
}
