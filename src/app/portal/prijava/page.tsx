"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { startAuthentication } from "@simplewebauthn/browser";
import { bazaUPregledniku } from "@/lib/supabase/klijent";

/**
 * Prijava u portal.
 *
 * Zamjenjuje staru stranicu /radnici, koja je imala jednu lozinku
 * zapisanu u kodu, istu za sve. Sad svatko ima svoj racun, pa se u
 * bazi zna tko je sto napravio i tko sto smije vidjeti.
 *
 * Face ID je gore, kao u dizajnu, i pokaze se samo kad ga uredaj zna
 * napraviti. Lozinka ostaje ispod i nije rezerva nego ravnopravan put:
 * Face ID se vezuje uz jedan uredaj, pa bi bez lozinke izgubljen
 * telefon znacio izgubljen racun.
 */

function Obrazac() {
  const router = useRouter();
  const parametri = useSearchParams();
  const [email, setEmail] = useState("");
  const [lozinka, setLozinka] = useState("");
  const [greska, setGreska] = useState<string | null>(null);
  const [radi, setRadi] = useState(false);
  const [imaFaceId, setImaFaceId] = useState(false);
  const [faceIdRadi, setFaceIdRadi] = useState(false);

  /*
   * Gumb se crta tek kad se zna da uredaj ima ugradenu provjeru —
   * inace bi na stolnom racunalu nudio nesto sto ne postoji. Provjera
   * mora u useEffect jer window na posluzitelju nema.
   */
  useEffect(() => {
    if (typeof window === "undefined" || !window.PublicKeyCredential) return;
    window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
      .then(setImaFaceId)
      .catch(() => setImaFaceId(false));
  }, []);

  /** Natrag tamo gdje je krenuo, ako je proxy to zapamtio. */
  function kamoDalje(): string {
    const dalje = parametri.get("dalje");
    return dalje?.startsWith("/portal") ? dalje : "/portal";
  }

  async function faceId() {
    setGreska(null);
    setFaceIdRadi(true);
    try {
      const postavke = await fetch("/api/portal/faceid/prijava").then((o) =>
        o.json(),
      );
      const potpis = await startAuthentication({ optionsJSON: postavke });

      const o = await fetch("/api/portal/faceid/prijava", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(potpis),
      });
      const tijelo = await o.json();
      if (!o.ok) throw new Error(tijelo.greska ?? "Prijava nije prošla.");

      // Jednokratni token iz provjerenog potpisa pretvara se u sesiju.
      const { error } = await bazaUPregledniku().auth.verifyOtp({
        token_hash: tijelo.token,
        type: "magiclink",
      });
      if (error) throw new Error("Prijava nije prošla.");

      router.push(kamoDalje());
      router.refresh();
    } catch (e) {
      /*
       * Kad covjek sam odustane, iPhone to javi kao gresku. To nije
       * kvar i ne treba crvenu poruku.
       */
      const odustao =
        e instanceof Error &&
        (e.name === "NotAllowedError" || e.name === "AbortError");
      if (!odustao) {
        setGreska(
          e instanceof Error ? e.message : "Face ID nije uspio. Upiši lozinku.",
        );
      }
      setFaceIdRadi(false);
    }
  }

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

    router.push(kamoDalje());
    router.refresh();
  }

  return (
    <form onSubmit={posalji} className="mt-auto flex w-full flex-col gap-2.5">
      {imaFaceId && (
        <>
          <button
            type="button"
            onClick={faceId}
            disabled={faceIdRadi}
            className="flex h-[54px] items-center justify-center gap-2.5 rounded-2xl bg-[var(--p-action)] text-[17px] font-bold text-white disabled:opacity-60"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
              <path d="M9 10v1M15 10v1M12 10v3h-1M9 16c1.8 1.2 4.2 1.2 6 0" />
            </svg>
            {faceIdRadi ? "Čekam…" : "Prijava Face IDom"}
          </button>

          <div className="my-1 flex items-center gap-3">
            <span className="h-px flex-1 bg-[var(--p-line)]" />
            <span className="text-[13px] font-semibold text-[var(--p-sub)]">
              ILI LOZINKOM
            </span>
            <span className="h-px flex-1 bg-[var(--p-line)]" />
          </div>
        </>
      )}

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
