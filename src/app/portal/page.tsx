import Link from "next/link";
import { dohvatiPoslove, zbrojDanas, dohvatiPodsjetnike, type Posao } from "@/lib/portal/podaci";
import type { Stanje } from "@/lib/portal/vrijeme";

/**
 * Danas — prvi zaslon portala.
 *
 * Namjerno nema nadzorne ploce ni grafova: u ruci na terenu citaju se
 * samo tri stvari, s kim, kada i koliko. Datum se racuna po zagrebackom
 * vremenu pri svakom dolasku, da ne ostane zaleden na dan gradnje.
 */
export const dynamic = "force-dynamic";

function datumDanas(): string {
  const tekst = new Date().toLocaleDateString("hr-HR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "Europe/Zagreb",
  });
  return tekst.charAt(0).toUpperCase() + tekst.slice(1);
}

/** Svako stanje nosi svoje boje — iz dizajna, bez odstupanja. */
const STIL: Record<
  Stanje,
  {
    kartica: string;
    krug: string;
    gumb: string;
    ikonaGumba: string;
    pilula: string;
    sjena: boolean;
  }
> = {
  kasni: {
    kartica:
      "bg-[var(--p-late-card)] border-2 border-[var(--p-late)]",
    krug: "bg-[var(--p-late-soft)] text-[var(--p-late-text)]",
    gumb: "bg-[var(--p-action)]",
    ikonaGumba: "#ffffff",
    pilula: "bg-[var(--p-late)] text-white font-bold",
    sjena: true,
  },
  danas: {
    kartica: "bg-[var(--p-card)] border border-[var(--p-line)]",
    krug: "bg-[var(--p-soft)] text-[var(--p-blue)]",
    gumb: "bg-[var(--p-action)]",
    ikonaGumba: "#ffffff",
    pilula: "bg-[var(--p-soft)] text-[var(--p-blue)] font-bold",
    sjena: true,
  },
  uskoro: {
    kartica: "bg-[var(--p-card)] border border-[var(--p-line)]",
    krug: "bg-[var(--p-mute)] text-[var(--p-sub)]",
    gumb: "bg-[var(--p-soft)]",
    ikonaGumba: "currentColor",
    pilula: "bg-[var(--p-mute)] text-[var(--p-text)] font-semibold",
    sjena: false,
  },
};

const SLUSALICA =
  "M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z";

function Kartica({ posao }: { posao: Posao }) {
  const s = STIL[posao.stanje];

  return (
    <div
      className={`rounded-[20px] py-3 pl-3.5 pr-3 ${s.kartica}`}
      style={s.sjena ? { boxShadow: "var(--p-shadow)" } : undefined}
    >
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className={`flex size-11 flex-none items-center justify-center rounded-full text-base font-bold ${s.krug}`}
        >
          {posao.ini}
        </div>

        <Link
          href={`/portal/posao/${posao.id}`}
          className="flex min-w-0 flex-1 flex-col"
        >
          <span className="truncate text-[17px] font-bold">{posao.ime}</span>
          <span className="truncate text-sm text-[var(--p-sub)]">
            {posao.opis}
          </span>
        </Link>

        <a
          href={`tel:${posao.telefon}`}
          aria-label={`Nazovi: ${posao.ime}`}
          className={`flex size-[52px] flex-none items-center justify-center rounded-full text-[var(--p-blue)] ${s.gumb}`}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill={s.ikonaGumba} aria-hidden="true">
            <path d={SLUSALICA} />
          </svg>
        </a>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className={`rounded-full px-3 py-1.5 text-[15px] ${s.pilula}`}>
          {posao.kada}
        </div>
        <div className="text-2xl font-extrabold tracking-[-0.5px] tabular-nums">
          {posao.iznos}
        </div>
      </div>
    </div>
  );
}

function Skupina({
  naslov,
  stanje,
  tocka,
  svi,
}: {
  naslov: string;
  stanje: Stanje;
  tocka?: boolean;
  svi: Posao[];
}) {
  const poslovi = svi.filter((p) => p.stanje === stanje);
  if (poslovi.length === 0) return null;

  return (
    <section>
      <h2
        className="mb-1.5 mt-3.5 flex items-center gap-2 text-[13px] font-bold tracking-[0.5px]"
        style={{ color: tocka ? "var(--p-late-text)" : "var(--p-sub)" }}
      >
        {tocka && (
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-[var(--p-late)]"
          />
        )}
        {naslov} · {poslovi.length}
      </h2>
      <div className="flex flex-col gap-2.5">
        {poslovi.map((p) => (
          <Kartica key={p.id} posao={p} />
        ))}
      </div>
    </section>
  );
}

export default async function DanasPage() {
  /*
   * Tri upita paralelno. Pravila u bazi vec filtriraju sto tko smije
   * vidjeti, pa ovdje nema provjere uloge: radniku zbrojDanas vrati
   * prazan string jer mu posao_financije nije dostupan.
   */
  const [poslovi, zbroj, podsjetnici] = await Promise.all([
    dohvatiPoslove(),
    zbrojDanas(),
    dohvatiPodsjetnike(),
  ]);

  const brojPodsjetnika = podsjetnici.length;
  const danasnjih = poslovi.filter((p) => p.stanje !== "uskoro").length;

  return (
    <div
      className="flex flex-col px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
            Danas
          </h1>
          <p className="text-[15px] text-[var(--p-sub)]">{datumDanas()}</p>
        </div>

        <div className="mt-0.5 flex gap-2.5">
          <Link
            href="/portal/podsjetnici"
            aria-label={`Podsjetnici, ${brojPodsjetnika} neobavljenih`}
            className="relative flex size-11 items-center justify-center rounded-full bg-[var(--p-soft)] text-[var(--p-blue)]"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0" />
            </svg>
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--p-late)] px-1.5 text-xs font-extrabold text-white">
              {brojPodsjetnika}
            </span>
          </Link>

          {/*
            Ovdje je u dizajnu stajao plus koji vodi na obrazac u tri
            koraka. Vodi na AI jer je brze reci jednom recenicom nego
            proci tri koraka u autu — a AI svejedno zna dodati i posao
            i klijenta i ponudu i podsjetnik. Rucni unos je i dalje tu,
            poveznicom unutar AI zaslona.
          */}
          <Link
            href="/portal/ai"
            aria-label="AI pomoćnik — dodaj posao, klijenta, ponudu ili podsjetnik"
            className="flex size-11 items-center justify-center rounded-full bg-[var(--p-action)]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
              <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
            </svg>
          </Link>
        </div>
      </div>

      <div className="mt-2.5 flex items-baseline gap-2">
        <div className="text-[30px] font-extrabold tracking-[-0.8px] tabular-nums">
          {zbroj}
        </div>
        <div className="text-[15px] text-[var(--p-sub)]">
          za danas · {danasnjih} stavke
        </div>
      </div>

      <Skupina naslov="KASNI" stanje="kasni" tocka svi={poslovi} />
      <Skupina naslov="DANAS" stanje="danas" svi={poslovi} />
      <Skupina naslov="USKORO" stanje="uskoro" svi={poslovi} />
    </div>
  );
}
