/**
 * Racunanje vremena u zagrebackoj zoni.
 *
 * Posluzitelj na Vercelu radi po UTC-u. Bez ovoga bi se "danas" lomilo
 * u pono po UTC-u, dakle u 1 ili 2 ujutro po nasem — i posao zakazan
 * za 00:30 bi se pokazivao kao jucerasnji.
 */

export const ZONA = "Europe/Zagreb";

/** Datum u obliku 2026-12-25, po zagrebackom danu. */
export function danUZagrebu(d: Date): string {
  // en-CA daje ISO poredak, pa se datumi daju usporedivati kao tekst.
  return d.toLocaleDateString("en-CA", { timeZone: ZONA });
}

/** Sat i minuta, npr. "14:30". */
export function satUZagrebu(d: Date): string {
  return d.toLocaleTimeString("hr-HR", {
    timeZone: ZONA,
    hour: "2-digit",
    minute: "2-digit",
  });
}

/** "1 h 20 min", "40 min", "3 h". Bez vodecih nula. */
export function trajanjeTekst(minuta: number): string {
  const m = Math.max(0, Math.round(minuta));
  const h = Math.floor(m / 60);
  const ost = m % 60;
  if (h === 0) return `${ost} min`;
  if (ost === 0) return `${h} h`;
  return `${h} h ${ost} min`;
}

export type Stanje = "kasni" | "danas" | "uskoro";

export function stanjeOd(termin: Date, sada: Date): Stanje {
  if (termin.getTime() < sada.getTime()) return "kasni";
  return danUZagrebu(termin) === danUZagrebu(sada) ? "danas" : "uskoro";
}

/**
 * Kako vrijeme stoji na kartici.
 *
 * Posao koji kasni pokazuje koliko kasni, a ne kad je bio — to je ono
 * sto covjek u tom trenutku treba znati.
 */
export function kadaTekst(termin: Date, sada: Date): string {
  const razlikaMin = (termin.getTime() - sada.getTime()) / 60000;

  if (razlikaMin < 0) return `Kasni ${trajanjeTekst(-razlikaMin)}`;

  const danTermina = danUZagrebu(termin);
  const danas = danUZagrebu(sada);

  if (danTermina === danas) {
    return `${satUZagrebu(termin)} · za ${trajanjeTekst(razlikaMin)}`;
  }

  const sutra = new Date(sada.getTime() + 86_400_000);
  if (danTermina === danUZagrebu(sutra)) {
    return `Sutra u ${satUZagrebu(termin)}`;
  }

  const dan = termin.toLocaleDateString("hr-HR", {
    timeZone: ZONA,
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  return `${dan} u ${satUZagrebu(termin)}`;
}

/** "AR", "MM" — prva slova prve dvije rijeci. */
export function inicijali(ime: string): string {
  const rijeci = ime
    .replace(/\bd\.?\s?o\.?\s?o\.?/gi, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (rijeci.length === 0) return "?";
  if (rijeci.length === 1) return rijeci[0].slice(0, 2).toUpperCase();
  return (rijeci[0][0] + rijeci[1][0]).toUpperCase();
}

/** Centi u "6.195 €". Prazno kad iznosa nema — radnik ga ne vidi. */
export function euri(centi: number | null | undefined): string {
  if (centi === null || centi === undefined) return "";
  return `${Math.round(centi / 100).toLocaleString("hr-HR")} €`;
}

/** Cijeli euri u "6.195 €". Za zaslone koji racunaju zbrojeve sami. */
export function euriBroj(iznos: number): string {
  return `${Math.round(iznos).toLocaleString("hr-HR")} €`;
}
