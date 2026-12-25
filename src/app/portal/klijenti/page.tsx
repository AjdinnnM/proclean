import { dohvatiKlijente } from "@/lib/portal/podaci";
import { Popis } from "./Popis";

/**
 * Klijenti, poredani po prometu.
 *
 * Citanje je ovdje, na posluzitelju; pretraga je u Popisu, jer trazi
 * stanje u pregledniku. Promet dolazi prazan radniku — zbroj se racuna
 * iz tablice koju on ne smije citati.
 */
export const dynamic = "force-dynamic";

export default async function KlijentiPage() {
  const klijenti = await dohvatiKlijente();
  return <Popis klijenti={klijenti} />;
}
