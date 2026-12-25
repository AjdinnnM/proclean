import Link from "next/link";

/**
 * Prijava.
 *
 * Zasad samo izgled — prava prijava dolazi s bazom, gdje svaki radnik
 * dobiva svoj racun. Vazno je da zamijeni sadasnju stranicu /radnici,
 * koja ima jednu lozinku zapisanu u kodu, istu za sve.
 */
export default function PrijavaPage() {
  return (
    <div className="flex min-h-screen flex-col items-center gap-3.5 px-6 pb-10 pt-[120px]">
      <div className="flex items-center gap-1.5 text-[30px] font-extrabold tracking-[-0.8px] text-[var(--p-action)]">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#3B82F6" aria-hidden="true">
          <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" />
        </svg>
        proclean
      </div>
      <p className="text-[17px] font-medium text-[var(--p-sub)]">
        Interni alat za ekipu
      </p>

      <Link
        href="/portal"
        aria-label="Prijava s Face ID"
        className="mt-[60px] flex size-[132px] items-center justify-center rounded-[36px] border border-[var(--p-line)] bg-[var(--p-card)]"
        style={{ boxShadow: "var(--p-shadow)" }}
      >
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--p-action)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2M9 9v1.5M15 9v1.5M12 9v4.5h-1M9 16c1.7 1.3 4.3 1.3 6 0" />
        </svg>
      </Link>
      <div className="text-[17px] font-bold">Prijava s Face ID</div>

      <div className="mt-auto flex w-full flex-col gap-2.5">
        <label
          htmlFor="email"
          className="text-sm font-semibold text-[var(--p-sub)]"
        >
          Ili e-mailom i lozinkom
        </label>
        <input
          id="email"
          type="email"
          placeholder="ime@proclean.hr"
          className="h-[52px] rounded-[14px] border border-[var(--p-line)] bg-[var(--p-card)] px-4 text-[17px] text-[var(--p-text)]"
        />
        <Link
          href="/portal"
          className="flex h-[54px] items-center justify-center rounded-2xl bg-[var(--p-action)] text-[17px] font-bold text-white"
        >
          Nastavi
        </Link>
        <p className="text-center text-sm leading-5 text-[var(--p-sub)]">
          Svaki radnik ima svoj račun.
          <br />
          Lozinku postavlja vlasnik u odjeljku Ekipa.
        </p>
      </div>
    </div>
  );
}
