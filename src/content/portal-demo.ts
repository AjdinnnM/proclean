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

/* ------------------------------------------------------------------ */
/* Detalji posla                                                       */
/* ------------------------------------------------------------------ */

export type Stavka = {
  id: string;
  naziv: string;
  /** "Materijal · kupiti", "Zadatak · nazvati Matu" … */
  vrsta: string;
  /** Prazno kad stavka nema trosak. */
  cijena: string;
  gotovo: boolean;
};

export type Zapis = {
  datum: string;
  /** "poziv" crta slusalicu, sve ostalo papir. */
  vrsta: "poziv" | "poruka";
  tekst: string;
};

export type Ponuda = "poslana" | "prihvacena" | "naplacena";

export type Detalj = {
  tvrtka: string;
  osoba?: string;
  adresa?: string;
  usluga?: string;
  opseg?: string;
  termin?: string;
  trajanje?: string;
  uKalendaru?: boolean;
  ekipa?: string[];
  ponuda?: Ponuda;
  /** Npr. "Ponuda 190/2026 poslana 18. prosinca". */
  ponudaBiljeska?: string;
  /** Npr. "cca 0,68 €/m²". */
  poKvadratu?: string;
  stavke: Stavka[];
  troskovi?: string;
  ostaje?: string;
  fotografije?: string;
  povijest: Zapis[];
};

/**
 * Detalji stoje samo za posao koji je razraden u dizajnu.
 *
 * Za ostale namjerno nema izmisljenih adresa, kvadrata ni ponuda —
 * zaslon tada pokazuje ono sto se zna i presuti ostalo, umjesto da
 * prikaze podatak koji nitko nije upisao.
 */
export const DETALJI: Record<string, Detalj> = {
  "ventus-vires": {
    tvrtka: "Ventus Vires d.o.o.",
    osoba: "Mato Matić",
    adresa: "Trnjanski nasip 4, br. 23",
    usluga: "Garaža · strojno pranje podova",
    opseg: "cca 1.100 m² · 50 parkirnih mjesta",
    termin: "Danas, 14:30",
    trajanje: "Traje cca 4 h",
    uKalendaru: true,
    ekipa: ["[Radnik 1]", "[Radnik 2]"],
    ponuda: "poslana",
    ponudaBiljeska: "Ponuda 190/2026 poslana 18. prosinca",
    poKvadratu: "cca 0,68 €/m²",
    troskovi: "45 €",
    ostaje: "705 €",
    fotografije: "1 fotografija · od klijenta, 18. prosinca",
    stavke: [
      {
        id: "sredstvo",
        naziv: "Sredstvo za odmašćivanje",
        vrsta: "Materijal · kupiti",
        cijena: "45 €",
        gotovo: true,
      },
      {
        id: "stroj",
        naziv: "Stroj za pranje podova + usisavač",
        vrsta: "Oprema · ponijeti",
        cijena: "",
        gotovo: false,
      },
      {
        id: "rampa",
        naziv: "Dogovoriti otvaranje rampe",
        vrsta: "Zadatak · nazvati Matu",
        cijena: "",
        gotovo: false,
      },
    ],
    povijest: [
      {
        datum: "25. prosinca · AI bilješka",
        vrsta: "poruka",
        tekst: "Jako bitan klijent, dobar odnos. Garaža 750 €.",
      },
      {
        datum: "18. prosinca · poruka",
        vrsta: "poruka",
        tekst:
          "Poslana ponuda 190/2026 – 750 €, strojno metenje i pranje podova.",
      },
      {
        datum: "17. prosinca · poziv",
        vrsta: "poziv",
        tekst: "Dogovoreno: šaljemo ponudu za garažu na Trnju, 50 mjesta.",
      },
    ],
  },
};

/** Posao po oznaci iz adrese; undefined kad ga nema. */
export function nadiPosao(id: string): Posao | undefined {
  return POSLOVI.find((p) => p.id === id);
}

/* ------------------------------------------------------------------ */
/* Podsjetnici i pisma                                                 */
/* ------------------------------------------------------------------ */

/** Boja i naziv oznake na kartici podsjetnika. */
export type Vrsta =
  | "klijent"
  | "posao"
  | "suradnja"
  | "nazvati"
  | "ceka";

export type Radnja = "nazvati" | "cuti" | "vidjeti";

export type Podsjetnik = {
  id: string;
  ini: string;
  /** Ime u padezu koji ide uz radnju: "Nazvati Sinisu Dadica". */
  ime: string;
  opis: string;
  vrsta: Vrsta;
  radnja: Radnja;
  kad: string;
  /** Crveni datum — danas ili vec kasni. */
  hitno: boolean;
  telefon: string;
};

export const PODSJETNICI: Podsjetnik[] = [
  { id: "dadic", ini: "SD", ime: "Sinišu Dadića", opis: "TRI D Property Consulting · skladišta", vrsta: "klijent", radnja: "nazvati", kad: "Danas", hitno: true, telefon: "+385994840416" },
  { id: "medunovic", ini: "MM", ime: "Maju Medunović", opis: "Z Centar · potvrditi garažu", vrsta: "klijent", radnja: "nazvati", kad: "Danas", hitno: true, telefon: "+385994840416" },
  { id: "armus", ini: "AR", ime: "Armus d.o.o.", opis: "Ponuda 188 · čeka odgovor", vrsta: "posao", radnja: "cuti", kad: "Pon 28. pro", hitno: false, telefon: "+385994840416" },
  { id: "fell", ini: "DF", ime: "Daliborom Fellom", opis: "Poslovni Park Zagreb · nakon pisma", vrsta: "klijent", radnja: "cuti", kad: "Uto 29. pro", hitno: false, telefon: "+385994840416" },
  { id: "jolly", ini: "JA", ime: "Jolly AUTOline", opis: "Salon · dogovor termina", vrsta: "posao", radnja: "vidjeti", kad: "Sutra 9:00", hitno: false, telefon: "+385994840416" },
  { id: "partner", ini: "PS", ime: "[Partner za suradnju]", opis: "Npr. soboslikar ili podizvođač", vrsta: "suradnja", radnja: "vidjeti", kad: "Sri 30. pro", hitno: false, telefon: "+385994840416" },
];

export type Pismo = {
  id: string;
  ini: string;
  ime: string;
  opis: string;
  /** "nazvati" znaci da se javio i ceka poziv. */
  status: "nazvati" | "ceka";
  kad: string;
  telefon: string;
};

export const PISMA: Pismo[] = [
  { id: "p-dadic", ini: "SD", ime: "Siniša Dadić", opis: "TRI D Property Consulting · pismo skladišta", status: "nazvati", kad: "Poslano u prosincu", telefon: "+385994840416" },
  { id: "p-medunovic", ini: "MM", ime: "Maja Medunović", opis: "Z Centar · pismo garaže", status: "nazvati", kad: "Poslano u prosincu", telefon: "+385994840416" },
  { id: "p-fell", ini: "DF", ime: "Dalibor Fell", opis: "Poslovni Park Zagreb · pismo skladišta", status: "ceka", kad: "Poslano u prosincu", telefon: "+385994840416" },
  { id: "p-bjelogrlic", ini: "NB", ime: "Nenad Bjelogrlić", opis: "VGP Park Lučko · pismo skladišta", status: "ceka", kad: "Poslano u prosincu", telefon: "+385994840416" },
  { id: "p-cirjak", ini: "RČ", ime: "Renata Čirjak", opis: "Kuehne+Nagel · pismo skladišta", status: "ceka", kad: "Poslano u prosincu", telefon: "+385994840416" },
  { id: "p-galleria", ini: "GB", ime: "Uprava zgrade", opis: "Galleria Business Center · pismo garaže", status: "ceka", kad: "Poslano u prosincu", telefon: "+385994840416" },
];

/** Koliko je pisama ukupno poslano — brojka iz dizajna, veca od popisa. */
export const PISAMA_POSLANO = 60;

/* ------------------------------------------------------------------ */
/* Tjedan                                                              */
/* ------------------------------------------------------------------ */

export type Dan = {
  dan: string;
  broj: string;
  /** Imena klijenata, ili "Slobodno". */
  poslovi: string;
  opis: string;
  /** Prazno kad tog dana nema posla. */
  iznos: string;
  danas: boolean;
};

export const TJEDAN: Dan[] = [
  { dan: "PON", broj: "21", poslovi: "Slobodno", opis: "Dodaj posao tipkom +", iznos: "", danas: false },
  { dan: "UTO", broj: "22", poslovi: "Slobodno", opis: "Dodaj posao tipkom +", iznos: "", danas: false },
  { dan: "SRI", broj: "23", poslovi: "Slobodno", opis: "Dodaj posao tipkom +", iznos: "", danas: false },
  { dan: "ČET", broj: "24", poslovi: "Slobodno", opis: "Dodaj posao tipkom +", iznos: "", danas: false },
  { dan: "PET", broj: "25", poslovi: "Armus, Ventus Vires, Gregorić", opis: "Danas · 3 posla", iznos: "7.495 €", danas: true },
  { dan: "SUB", broj: "26", poslovi: "Jolly AUTOline", opis: "1 posao · 9:00", iznos: "2.000 €", danas: false },
  { dan: "NED", broj: "27", poslovi: "Slobodno", opis: "Dodaj posao tipkom +", iznos: "", danas: false },
];

export const TJEDAN_RASPON = "21. – 27. prosinca";
export const TJEDAN_ZBROJ = "9.495 €";

/* ------------------------------------------------------------------ */
/* Klijenti i ekipa                                                    */
/* ------------------------------------------------------------------ */

export type Klijent = {
  id: string;
  ini: string;
  ime: string;
  opis: string;
  promet: string;
};

export const KLIJENTI: Klijent[] = [
  { id: "armus", ini: "AR", ime: "Armus d.o.o.", opis: "Kovinska 25B · ponuda 188", promet: "6.195 €" },
  { id: "jolly", ini: "JA", ime: "Jolly AUTOline d.o.o.", opis: "Salon, Slavonska · ponuda 189", promet: "2.000 €" },
  { id: "ventus", ini: "MM", ime: "Ventus Vires d.o.o.", opis: "Mato Matić · garaža Trnje", promet: "750 €" },
  { id: "blanquart", ini: "AB", ime: "Ana Blanquart", opis: "Stan nakon renovacije", promet: "600 €" },
  { id: "gregoric", ini: "SG", ime: "Snježana Gregorić", opis: "Stan i ljetna kuhinja", promet: "550 €" },
  { id: "petra", ini: "PE", ime: "Petra", opis: "Stan u centru, 110 m²", promet: "385 €" },
  { id: "crnomerec", ini: "Č2", ime: "Črnomerec 21", opis: "Stambena zgrada · garaža", promet: "250 €" },
];

export type StanjeRadnika = "posao" | "voznja" | "slobodan";

export type Radnik = {
  id: string;
  ini: string;
  ime: string;
  gdje: string;
  stanje: StanjeRadnika;
  vrijeme: string;
  telefon: string;
};

/**
 * Imena radnika su jos oznake iz dizajna.
 *
 * Nisam ih izmisljao jer ne znam tko je u ekipi; upisuju se kad se
 * svakome otvori racun.
 */
export const EKIPA: Radnik[] = [
  { id: "r1", ini: "R1", ime: "[Radnik 1]", gdje: "Ventus Vires · garaža Trnje", stanje: "posao", vrijeme: "od 14:30", telefon: "+385994840416" },
  { id: "r2", ini: "R2", ime: "[Radnik 2]", gdje: "Prema Trnju", stanje: "voznja", vrijeme: "stiže za 15 min", telefon: "+385994840416" },
  { id: "r3", ini: "R3", ime: "[Radnik 3]", gdje: "Nema posla danas", stanje: "slobodan", vrijeme: "sutra Jolly AUTOline, 9:00", telefon: "+385994840416" },
];

/* ------------------------------------------------------------------ */
/* Ponude                                                              */
/* ------------------------------------------------------------------ */

export type VrstaPonude = "garaza" | "stubiste" | "ostalo";

export type Stavka190 = {
  broj: string;
  klijent: string;
  opis: string;
  datum: string;
  /** Vrijednost u eurima; 0 znaci da iznos jos nije upisan. */
  iznos: number;
  vrsta: VrstaPonude;
};

export const PONUDE: Stavka190[] = [
  { broj: "190", klijent: "Ventus Vires d.o.o.", opis: "garaža Trnje", datum: "18. pro", iznos: 750, vrsta: "garaza" },
  { broj: "189", klijent: "Jolly AUTOline d.o.o.", opis: "salon nakon radova", datum: "16. pro", iznos: 2000, vrsta: "ostalo" },
  { broj: "188", klijent: "Armus d.o.o.", opis: "zgrada Kovinska 25B", datum: "16. pro", iznos: 6195, vrsta: "ostalo" },
  { broj: "186", klijent: "Snježana Gregorić", opis: "stan i ljetna kuhinja", datum: "16. pro", iznos: 550, vrsta: "ostalo" },
  { broj: "185", klijent: "Črnomerec 21", opis: "garaža zgrade", datum: "12. pro", iznos: 250, vrsta: "garaza" },
  { broj: "181", klijent: "Metod Bertoša", opis: "stubište", datum: "pro", iznos: 0, vrsta: "stubiste" },
  { broj: "180", klijent: "Ana Blanquart", opis: "stan nakon renovacije", datum: "2. pro", iznos: 600, vrsta: "ostalo" },
];

/** 1234567 -> "1.234.567 €", po hrvatskom pisanju tisucica. */
export function euri(iznos: number): string {
  return `${iznos.toLocaleString("hr-HR")} €`;
}
