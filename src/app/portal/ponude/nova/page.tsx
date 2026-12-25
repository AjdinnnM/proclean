import { redirect } from "next/navigation";

/**
 * Nova ponuda s AI.
 *
 * Dizajn ima zaseban zaslon za ovo, ali on radi isto sto i AI pomocnik
 * — upit u razgovoru, pa kartica s rezultatom na provjeru. Dok nema
 * posluzitelja, dva ista zaslona bila bi samo dvostruki posao, pa
 * vodi na pomocnika.
 */
export default function NovaPonudaPage() {
  redirect("/portal/ai");
}
