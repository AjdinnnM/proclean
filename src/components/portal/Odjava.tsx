"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { bazaUPregledniku } from "@/lib/supabase/klijent";

/**
 * Odjava.
 *
 * Mora biti gumb, ne poveznica na /portal/prijava: dok prijava stoji u
 * kolacicu, proxy bi s te stranice odmah vratio natrag u portal, pa bi
 * izgledalo da odjava ne radi.
 *
 * router.refresh() nakon toga baca ono sto je posluzitelj vec nacrtao
 * za prijavljenog covjeka. Bez toga bi zasloni nakratko jos pokazivali
 * tude podatke iz predmemorije.
 */
export function Odjava() {
  const router = useRouter();
  const [radi, setRadi] = useState(false);

  async function odjavi() {
    setRadi(true);
    await bazaUPregledniku().auth.signOut();
    router.push("/portal/prijava");
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={odjavi}
      disabled={radi}
      className="mt-2 flex h-14 items-center justify-center rounded-[18px] bg-[var(--p-mute)] text-[17px] font-bold text-[var(--p-text)] disabled:opacity-60"
    >
      {radi ? "Odjavljujem…" : "Odjava"}
    </button>
  );
}
