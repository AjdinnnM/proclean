/**
 * Primjeri podataka za portal, dok nema baze.
 *
 * Namjerno stoje odvojeno od zaslona, da se kasnije zamijene pozivom na
 * bazu bez diranja izgleda. Imena i iznosi su iz dizajna.
 */

export type Stanje = "kasni" | "danas" | "uskoro";

export type Posao = {
  id: string;
  /** Inicijali u krugu, kad nema fotografije. */
  ini: string;
  ime: string;
  /** Tvrtka i mjesto — drugi redak na kartici. */
  opis: string;
  /** Kako se vrijeme čita na kartici: "14:30 · za 40 min". */
  kada: string;
  /** Iznos već složen za prikaz, s eurom. */
  iznos: string;
  telefon: string;
  stanje: Stanje;
};

export const POSLOVI: Posao[] = [
  {
    id: "armus-188",
    ini: "AR",
    ime: "Armus d.o.o.",
    opis: "Javiti se za ponudu 188 · Kovinska 25B",
    kada: "Kasni 1 h 20 min",
    iznos: "6.195 €",
    telefon: "+385994840416",
    stanje: "kasni",
  },
  {
    id: "ventus-vires",
    ini: "MM",
    ime: "Mato Matić",
    opis: "Ventus Vires d.o.o. · garaža Trnje",
    kada: "14:30 · za 40 min",
    iznos: "750 €",
    telefon: "+385994840416",
    stanje: "danas",
  },
  {
    id: "gregoric",
    ini: "SG",
    ime: "Snježana Gregorić",
    opis: "Stan i ljetna kuhinja",
    kada: "17:00 · za 3 h",
    iznos: "550 €",
    telefon: "+385994840416",
    stanje: "danas",
  },
  {
    id: "jolly-autoline",
    ini: "JA",
    ime: "Jolly AUTOline d.o.o.",
    opis: "Salon, Slavonska avenija",
    kada: "Sutra u 9:00",
    iznos: "2.000 €",
    telefon: "+385994840416",
    stanje: "uskoro",
  },
];

/** Zbroj za danas — ono krupno pod naslovom. */
export const ZBROJ_DANAS = "7.495 €";

/** Koliko podsjetnika visi na zvoncu gore desno. */
export const BROJ_PODSJETNIKA = 6;
