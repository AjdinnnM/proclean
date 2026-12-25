import { TJEDAN, TJEDAN_RASPON, TJEDAN_ZBROJ } from "@/content/portal-demo";

/**
 * Tjedan — poslovi po danima.
 *
 * Zbroj je gore u plavom, da se jednim pogledom vidi koliko tjedan
 * nosi. Dani bez posla ostaju na popisu namjerno: prazan dan je takoder
 * podatak, i odmah se vidi gdje jos ima mjesta.
 */
export default function TjedanPage() {
  const sPoslom = TJEDAN.filter((d) => d.iznos).length;

  return (
    <div
      className="flex flex-col gap-3.5 px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <div className="flex flex-col gap-0.5">
        <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
          Tjedan
        </h1>
        <p className="text-[15px] text-[var(--p-sub)]">{TJEDAN_RASPON}</p>
      </div>

      <div className="flex items-end justify-between rounded-[20px] bg-[var(--p-action)] px-[18px] py-4 text-white">
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Ukupno ovaj tjedan</span>
          <span className="text-[40px] font-extrabold leading-[46px] tracking-[-1px] tabular-nums">
            {TJEDAN_ZBROJ}
          </span>
        </div>
        <span className="pb-1.5 text-[15px] font-semibold">
          {TJEDAN.reduce(
            (zbroj, d) => zbroj + (d.danas ? 3 : d.iznos ? 1 : 0),
            0,
          )}{" "}
          posla
        </span>
      </div>

      <div className="flex flex-col overflow-hidden rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)]">
        {TJEDAN.map((d, i) => (
          <div
            key={d.broj}
            className="flex items-center gap-3.5 px-4 py-3"
            style={{
              background: d.danas ? "var(--p-soft)" : "transparent",
              borderBottom:
                i === TJEDAN.length - 1
                  ? undefined
                  : "1px solid var(--p-line)",
            }}
          >
            <div
              className="flex w-11 flex-none flex-col items-center"
              style={{ color: d.danas ? "var(--p-blue)" : "var(--p-text)" }}
            >
              <span className="text-[13px] font-bold">{d.dan}</span>
              <span className="text-[22px] font-extrabold leading-[26px]">
                {d.broj}
              </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col">
              <span
                className="truncate text-base font-semibold"
                style={{ color: d.iznos ? "var(--p-text)" : "var(--p-sub)" }}
              >
                {d.poslovi}
              </span>
              <span className="text-sm text-[var(--p-sub)]">{d.opis}</span>
            </div>

            {d.iznos && (
              <span className="text-xl font-extrabold tabular-nums">
                {d.iznos}
              </span>
            )}
          </div>
        ))}
      </div>

      <p className="px-1 text-sm text-[var(--p-sub)]">
        {sPoslom} od {TJEDAN.length} dana ima posao.
      </p>
    </div>
  );
}
