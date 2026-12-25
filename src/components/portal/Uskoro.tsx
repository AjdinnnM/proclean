import Link from "next/link";

/**
 * Privremeni zaslon za dijelove portala koji jos nisu napravljeni.
 *
 * Stoji da se iz donje navigacije ne dolazi na gresku 404 dok se gradi
 * prva faza. Svaki od ovih zaslona zamijenit ce pravi sadrzaj.
 */
export function Uskoro({ naslov, opis }: { naslov: string; opis: string }) {
  return (
    <div
      className="flex flex-col px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
        {naslov}
      </h1>

      <div className="mt-6 rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)] p-5">
        <p className="text-[17px] font-bold">Još nije napravljeno</p>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--p-sub)]">
          {opis}
        </p>
        <Link
          href="/portal"
          className="mt-4 inline-flex h-11 items-center rounded-full bg-[var(--p-action)] px-5 text-[15px] font-bold text-white"
        >
          Natrag na Danas
        </Link>
      </div>
    </div>
  );
}
