"use client";

import { useEffect, useState } from "react";
import { startRegistration } from "@simplewebauthn/browser";

/**
 * Ukljucivanje Face IDa na ovom uredaju.
 *
 * Pokazuje se samo gdje ima smisla — na racunalu bez ugradene provjere
 * gumba nema. Vezan je uz uredaj, pa se na svakom telefonu ukljucuje
 * posebno; zato i pise "na ovom uredaju", da se ne ocekuje da se samo
 * prenese.
 */
export function FaceIdPrekidac() {
  const [moze, setMoze] = useState(false);
  const [radi, setRadi] = useState(false);
  const [poruka, setPoruka] = useState<string | null>(null);
  const [greska, setGreska] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !window.PublicKeyCredential) return;
    window.PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()
      .then(setMoze)
      .catch(() => setMoze(false));
  }, []);

  if (!moze) return null;

  async function ukljuci() {
    setGreska(null);
    setPoruka(null);
    setRadi(true);
    try {
      const postavke = await fetch("/api/portal/faceid/upis").then((o) => o.json());
      if (postavke.greska) throw new Error(postavke.greska);

      const upis = await startRegistration({ optionsJSON: postavke });

      const o = await fetch("/api/portal/faceid/upis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(upis),
      });
      const tijelo = await o.json();
      if (!o.ok) throw new Error(tijelo.greska ?? "Nije uspjelo.");

      setPoruka("Face ID je uključen. Sljedeći put se prijavljuješ licem.");
    } catch (e) {
      // Odustajanje nije kvar — iPhone ga javi kao gresku.
      const odustao =
        e instanceof Error &&
        (e.name === "NotAllowedError" || e.name === "AbortError");
      if (!odustao) {
        setGreska(e instanceof Error ? e.message : "Nije uspjelo.");
      }
    }
    setRadi(false);
  }

  return (
    <div className="flex flex-col gap-2 rounded-[18px] border border-[var(--p-line)] bg-[var(--p-card)] px-4 py-3.5">
      <span className="text-[17px] font-bold">Face ID na ovom uređaju</span>
      <span className="text-[15px] leading-[21px] text-[var(--p-sub)]">
        Umjesto tipkanja lozinke. Vrijedi samo za ovaj uređaj — lozinka
        ostaje i dalje, za slučaj da ostaneš bez njega.
      </span>

      {poruka && (
        <p className="text-[15px] font-semibold text-[#15803D]">{poruka}</p>
      )}
      {greska && (
        <p className="text-[15px] font-semibold text-[#B91C1C]">{greska}</p>
      )}

      <button
        type="button"
        onClick={ukljuci}
        disabled={radi}
        className="mt-1 flex h-[46px] items-center justify-center rounded-xl bg-[var(--p-action)] text-[16px] font-bold text-white disabled:opacity-60"
      >
        {radi ? "Čekam…" : poruka ? "Uključi još jednom" : "Uključi Face ID"}
      </button>
    </div>
  );
}
