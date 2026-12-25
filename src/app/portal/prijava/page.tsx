"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { bazaUPregledniku } from "@/lib/supabase/klijent";

/**
 * Prijava u portal.
 *
 * Zamjenjuje staru stranicu /radnici, koja je imala jednu lozinku
 * zapisanu u kodu, istu za sve. Sad svatko ima svoj racun, pa se u
 * bazi zna tko je sto napravio i tko sto smije vidjeti.
 *
 * U dizajnu je Face ID glavni nacin prijave. Face ID na webu znaci
 * WebAuthn i zasebne kljuceve po uredaju — to dolazi kasnije. Dotad
 * ima nesto gotovo jednako dobro: kad se lozinka spremi u iCloud
 * Keychain, iPhone je sam nudi i otkljuca Face IDom. Radnik je upise
 * jednom.
 */

function Obrazac() {
  const router = useRouter();
  const parametri = useSearchParams();
  const [email, setEmail] = useState("");
  const [lozinka, setLozinka] = useState("");
  const [greska, setGreska] = useState<string | null>(null);
  const [radi, setRadi] = useState(false);

  async function posalji(e: React.FormEvent) {
    e.preventDefault();
    setGreska(null);
    setRadi(true);

    const { error } = await bazaUPregledniku().auth.signInWithPassword({
      email: email.trim(),
      password: lozinka,
    });

    if (error) {
      /*
       * Supabase vraca "Invalid login credentials" i za krivi mail i za
       * krivu lozinku, namjerno — da se ne moze ispitivati koji mailovi
       * postoje. Prevodimo, ali ne otkrivamo vise nego original.
       */
      setGreska(
        error.message === "Invalid login credentials"
          ? "Pogrešan e-mail ili lozinka."
          : "Prijava nije uspjela. Provjeri vezu pa pokušaj ponovno.",
      );
      setRadi(false);
      return;
    }

    // Natrag tamo gdje je krenuo, ako je proxy to zapamtio.
    const dalje = parametri.get("dalje");
    router.push(dalje?.startsWith("/portal") ? dalje : "/portal");
    router.refresh();
  }

  return (
    <form onSubmit={posalji} className="mt-auto flex w-full flex-col gap-2.5">
      <label htmlFor="email" className="text-sm font-semibold text-[var(--p-sub)]">
        E-mail
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="username"
        required
        placeholder="ime@proclean.hr"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="h-[52px] rounded-[14px] border border-[var(--p-line)] bg-[var(--p-card)] px-4 text-[17px] text-[var(--p-text)]"
      />

      <label htmlFor="lozinka" className="mt-1 text-sm font-semibold text-[var(--p-sub)]">
        Lozinka
      </label>
      <input
        id="lozinka"
        name="lozinka"
        type="password"
        /*
         * current-password je ono sto iPhoneu kaze da ponudi spremljenu
         * lozinku i Face ID. Bez toga tipkovnica to ne nudi.
         */
        autoComplete="current-password"
        required
        value={lozinka}
        onChange={(e) => setLozinka(e.target.value)}
        className="h-[52px] rounded-[14px] border border-[var(--p-line)] bg-[var(--p-card)] px-4 text-[17px] text-[var(--p-text)]"
      />

      {greska && (
        <p
          role="alert"
          className="rounded-[12px] bg-[var(--p-late-soft)] px-3.5 py-2.5 text-[15px] font-medium text-[var(--p-late-text)]"
        >
          {greska}
        </p>
      )}

      <button
        type="submit"
        disabled={radi}
        className="mt-1 flex h-[54px] items-center justify-center rounded-2xl bg-[var(--p-action)] text-[17px] font-bold text-white disabled:opacity-60"
      >
        {radi ? "Prijavljujem…" : "Prijavi se"}
      </button>

      <p className="text-center text-sm leading-5 text-[var(--p-sub)]">
        Svaki radnik ima svoj račun.
        <br />
        Račune otvara vlasnik.
      </p>
    </form>
  );
}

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

      {/* useSearchParams trazi Suspense, inace build pukne na prerenderu. */}
      <Suspense fallback={<div className="mt-auto h-[300px]" />}>
        <Obrazac />
      </Suspense>
    </div>
  );
}
