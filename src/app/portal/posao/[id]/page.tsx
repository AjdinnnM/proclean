import { Uskoro } from "@/components/portal/Uskoro";

/**
 * Detalji posla. Zaslon iz dizajna je visok 1680 px i ima najvise
 * dijelova, pa dolazi odmah nakon sto potvrdis da je Danas dobar.
 */
export default function PosaoPage() {
  return (
    <Uskoro
      naslov="Posao"
      opis="Klijent, adresa s navigacijom, vrsta usluge, iznos i stanje ponude, tko ide na posao, bilješke, fotografije i povijest kontakta. Sljedeće na redu."
    />
  );
}
