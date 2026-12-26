/**
 * Primjeri iz dizajna, upisani u bazu.
 *
 * Portal cita bazu, a baza je nakon spajanja bila prazna — zasloni su
 * radili, ali nije se imalo sto vidjeti. Ovdje stoje isti poslovi, ponude,
 * podsjetnici i pisma koji su bili ugradeni u dizajn, pa sad postoje kao
 * redovi koje se da urediti, dopuniti ili obrisati.
 *
 * Skripta se smije pokrenuti vise puta. Svaki upis prvo provjeri postoji
 * li vec — po nazivu, broju ponude ili tekstu — pa preskoci.
 *
 *   node scripts/portal-primjeri.mjs
 *
 * Brisanje svega sto je ovdje upisano: vidi dno datoteke.
 *
 * Telefoni namjerno ostaju prazni. U dizajnu je svugdje stajao broj Pro
 * Cleana kao ispuna; upisati ga kao broj klijenta znacilo bi da portal
 * pokazuje krivi podatak kao da je tocan.
 */

import { readFileSync } from "node:fs";

/* --- postavke ------------------------------------------------------ */

const okolina = Object.fromEntries(
  readFileSync(new URL("../.env.local", import.meta.url), "utf8")
    .split("\n")
    .filter((r) => r.includes("=") && !r.trimStart().startsWith("#"))
    .map((r) => {
      const n = r.indexOf("=");
      return [r.slice(0, n).trim(), r.slice(n + 1).trim()];
    }),
);

const URL_BAZE = okolina.NEXT_PUBLIC_SUPABASE_URL;
const KLJUC = okolina.SUPABASE_SERVICE_ROLE_KEY;

if (!URL_BAZE || !KLJUC) {
  console.error("Nedostaje NEXT_PUBLIC_SUPABASE_URL ili SUPABASE_SERVICE_ROLE_KEY u .env.local");
  process.exit(1);
}

const ZAGLAVLJA = {
  apikey: KLJUC,
  Authorization: `Bearer ${KLJUC}`,
  "Content-Type": "application/json",
};

async function citaj(putanja) {
  const o = await fetch(`${URL_BAZE}/rest/v1/${putanja}`, { headers: ZAGLAVLJA });
  if (!o.ok) throw new Error(`GET ${putanja} → ${o.status} ${await o.text()}`);
  return o.json();
}

/**
 * PostgREST odbija skupni upis u kojem redovi nemaju iste kljuceve, pa se
 * svakom redu dopune oni koji mu nedostaju.
 */
function poravnaj(redovi) {
  const sviKljucevi = [...new Set(redovi.flatMap((r) => Object.keys(r)))];
  return redovi.map((r) =>
    Object.fromEntries(sviKljucevi.map((k) => [k, k in r ? r[k] : null])),
  );
}

async function upisi(tablica, redovi) {
  if (redovi.length === 0) return [];
  redovi = poravnaj(redovi);
  const o = await fetch(`${URL_BAZE}/rest/v1/${tablica}`, {
    method: "POST",
    headers: { ...ZAGLAVLJA, Prefer: "return=representation" },
    body: JSON.stringify(redovi),
  });
  if (!o.ok) throw new Error(`POST ${tablica} → ${o.status} ${await o.text()}`);
  return o.json();
}

/* --- vrijeme -------------------------------------------------------- */

const ZONA = "Europe/Zagreb";

/** Danasnji datum u Zagrebu kao "2026-12-26", bez obzira gdje skripta radi. */
function danas() {
  return new Date().toLocaleDateString("en-CA", { timeZone: ZONA });
}

/** Pomak u danima od danas, kao ISO datum. */
function dan(pomak) {
  const d = new Date(`${danas()}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + pomak);
  return d.toISOString().slice(0, 10);
}

/**
 * Termin kao trenutak, racunat iz zagrebackog zidnog sata.
 *
 * Zimi je Zagreb UTC+1, ljeti UTC+2. Umjesto pogadanja, pomak se izvuce
 * iz samog datuma — inace bi posao zakazan za 14:30 ljeti ispao u 15:30.
 */
function termin(pomakDana, sat, minuta = 0) {
  const datum = dan(pomakDana);
  const probni = new Date(`${datum}T${String(sat).padStart(2, "0")}:${String(minuta).padStart(2, "0")}:00Z`);
  const uZoni = new Date(probni.toLocaleString("en-US", { timeZone: ZONA }));
  const uUtc = new Date(probni.toLocaleString("en-US", { timeZone: "UTC" }));
  return new Date(probni.getTime() - (uZoni.getTime() - uUtc.getTime())).toISOString();
}

/* --- podaci iz dizajna ---------------------------------------------- */

/** Klijenti kojih jos nema — primatelji pisama i jedna ponuda. */
const NOVI_KLIJENTI = [
  { naziv: "TRI D Property Consulting", osoba: "Siniša Dadić", biljeska: "Skladišta · pismo u prosincu" },
  { naziv: "Z Centar", osoba: "Maja Medunović", biljeska: "Garaža · pismo u prosincu" },
  { naziv: "Poslovni Park Zagreb", osoba: "Dalibor Fell", biljeska: "Skladišta · pismo u prosincu" },
  { naziv: "VGP Park Lučko", osoba: "Nenad Bjelogrlić", biljeska: "Skladišta · pismo u prosincu" },
  { naziv: "Kuehne+Nagel", osoba: "Renata Čirjak", biljeska: "Skladišta · pismo u prosincu" },
  { naziv: "Galleria Business Center", osoba: "Uprava zgrade", biljeska: "Garaža · pismo u prosincu" },
  { naziv: "Metod Bertoša", osoba: null, biljeska: "Stubište · ponuda 181" },
];

const POSLOVI = [
  {
    klijent: "Armus d.o.o.",
    usluga: "Zgrada Kovinska 25B",
    adresa: "Kovinska 25B, Zagreb",
    termin: () => termin(0, 9, 0),
    biljeske: "Javiti se za ponudu 188.",
    financije: { vrijednost_cents: 619500, ponuda_stanje: "poslana", ponuda_broj: "188", ponuda_datum: `${new Date().getFullYear()}-12-16` },
  },
  {
    klijent: "Ventus Vires d.o.o.",
    usluga: "Garaža · strojno pranje podova",
    adresa: "Trnjanski nasip 4, br. 23",
    opseg: "cca 1.100 m² · 50 parkirnih mjesta",
    termin: () => termin(0, 14, 30),
    trajanje_min: 240,
    financije: { vrijednost_cents: 75000, troskovi_cents: 4500, ponuda_stanje: "poslana", ponuda_broj: "190", ponuda_datum: `${new Date().getFullYear()}-12-18` },
    stavke: [
      { naziv: "Sredstvo za odmašćivanje", vrsta: "materijal", cijena_cents: 4500, gotovo: true, redoslijed: 0 },
      { naziv: "Stroj za pranje podova + usisavač", vrsta: "oprema", gotovo: false, redoslijed: 1 },
      { naziv: "Dogovoriti otvaranje rampe", vrsta: "zadatak", gotovo: false, redoslijed: 2 },
    ],
    zapisi: [
      { vrsta: "ai", tekst: "Jako bitan klijent, dobar odnos. Garaža 750 €.", datum: `${new Date().getFullYear()}-12-25T10:00:00+01:00` },
      { vrsta: "poruka", tekst: "Poslana ponuda 190/2026 – 750 €, strojno metenje i pranje podova.", datum: `${new Date().getFullYear()}-12-18T10:00:00+01:00` },
      { vrsta: "poziv", tekst: "Dogovoreno: šaljemo ponudu za garažu na Trnju, 50 mjesta.", datum: `${new Date().getFullYear()}-12-17T10:00:00+01:00` },
    ],
  },
  {
    klijent: "Snježana Gregorić",
    usluga: "Stan i ljetna kuhinja",
    termin: () => termin(0, 17, 0),
    financije: { vrijednost_cents: 55000, ponuda_stanje: "poslana", ponuda_broj: "186", ponuda_datum: `${new Date().getFullYear()}-12-16` },
  },
  {
    klijent: "Jolly AUTOline d.o.o.",
    usluga: "Salon nakon radova",
    adresa: "Slavonska avenija, Zagreb",
    termin: () => termin(1, 9, 0),
    financije: { vrijednost_cents: 200000, ponuda_stanje: "poslana", ponuda_broj: "189", ponuda_datum: `${new Date().getFullYear()}-12-16` },
  },
];

const PONUDE = [
  { broj: "190", klijent: "Ventus Vires d.o.o.", vrsta: "garaza", iznos_cents: 75000, datum: "-12-18" },
  { broj: "189", klijent: "Jolly AUTOline d.o.o.", vrsta: "ostalo", iznos_cents: 200000, datum: "-12-16" },
  { broj: "188", klijent: "Armus d.o.o.", vrsta: "ostalo", iznos_cents: 619500, datum: "-12-16" },
  { broj: "186", klijent: "Snježana Gregorić", vrsta: "ostalo", iznos_cents: 55000, datum: "-12-16" },
  { broj: "185", klijent: "Črnomerec 21", vrsta: "garaza", iznos_cents: 25000, datum: "-12-12" },
  { broj: "181", klijent: "Metod Bertoša", vrsta: "stubiste", iznos_cents: null, datum: "-12-05" },
  { broj: "180", klijent: "Ana Blanquart", vrsta: "ostalo", iznos_cents: 60000, datum: "-12-02" },
];

const PODSJETNICI = [
  { klijent: "TRI D Property Consulting", radnja: "nazvati", vrsta: "klijent", tekst: "Nazvati Sinišu Dadića · skladišta", kada: () => termin(0, 10, 0) },
  { klijent: "Z Centar", radnja: "nazvati", vrsta: "klijent", tekst: "Nazvati Maju Medunović · potvrditi garažu", kada: () => termin(0, 11, 0) },
  { klijent: "Armus d.o.o.", radnja: "cuti", vrsta: "posao", tekst: "Ponuda 188 · čeka odgovor", kada: () => termin(2, 9, 0) },
  { klijent: "Poslovni Park Zagreb", radnja: "cuti", vrsta: "klijent", tekst: "Čuti se s Daliborom Fellom · nakon pisma", kada: () => termin(3, 9, 0) },
  { klijent: "Jolly AUTOline d.o.o.", radnja: "vidjeti", vrsta: "posao", tekst: "Salon · dogovor termina", kada: () => termin(1, 9, 0) },
  { klijent: null, radnja: "vidjeti", vrsta: "suradnja", tekst: "Partner za suradnju — npr. soboslikar ili podizvođač", kada: () => termin(4, 9, 0) },
];

const PISMA = [
  { klijent: "TRI D Property Consulting", status: "nazvati", biljeska: "Pismo skladišta — javio se, čeka poziv" },
  { klijent: "Z Centar", status: "nazvati", biljeska: "Pismo garaže — javio se, čeka poziv" },
  { klijent: "Poslovni Park Zagreb", status: "ceka", biljeska: "Pismo skladišta" },
  { klijent: "VGP Park Lučko", status: "ceka", biljeska: "Pismo skladišta" },
  { klijent: "Kuehne+Nagel", status: "ceka", biljeska: "Pismo skladišta" },
  { klijent: "Galleria Business Center", status: "ceka", biljeska: "Pismo garaže" },
];

/* --- upis ------------------------------------------------------------ */

const godina = new Date().getFullYear();

async function glavno() {
  /* klijenti */
  let klijenti = await citaj("klijenti?select=id,naziv");
  const nedostaju = NOVI_KLIJENTI.filter((k) => !klijenti.some((p) => p.naziv === k.naziv));
  if (nedostaju.length) await upisi("klijenti", nedostaju);
  console.log(`klijenti: +${nedostaju.length}`);

  klijenti = await citaj("klijenti?select=id,naziv");
  const idKlijenta = (naziv) => klijenti.find((k) => k.naziv === naziv)?.id ?? null;

  /* poslovi, uz financije, stavke i zapise */
  const postojeci = await citaj("poslovi?select=id,usluga,klijent_id");
  let brojPoslova = 0;
  for (const p of POSLOVI) {
    const kid = idKlijenta(p.klijent);
    if (postojeci.some((x) => x.usluga === p.usluga && x.klijent_id === kid)) continue;

    const [posao] = await upisi("poslovi", [{
      klijent_id: kid,
      usluga: p.usluga,
      adresa: p.adresa ?? null,
      opseg: p.opseg ?? null,
      termin: p.termin(),
      trajanje_min: p.trajanje_min ?? null,
      stanje: "planiran",
      biljeske: p.biljeske ?? null,
    }]);
    brojPoslova++;

    if (p.financije) await upisi("posao_financije", [{ posao_id: posao.id, ...p.financije }]);
    if (p.stavke) await upisi("stavke", p.stavke.map((s) => ({ posao_id: posao.id, ...s })));
    if (p.zapisi) await upisi("kontakt_zapisi", p.zapisi.map((z) => ({ posao_id: posao.id, klijent_id: kid, ...z })));
  }
  console.log(`poslovi: +${brojPoslova}`);

  /* ponude */
  const imaPonude = await citaj("ponude?select=broj");
  const novePonude = PONUDE
    .filter((p) => !imaPonude.some((x) => x.broj === p.broj))
    .map((p) => ({
      broj: p.broj,
      klijent_id: idKlijenta(p.klijent),
      vrsta: p.vrsta,
      iznos_cents: p.iznos_cents,
      datum: `${godina}${p.datum}`,
    }));
  if (novePonude.length) await upisi("ponude", novePonude);
  console.log(`ponude: +${novePonude.length}`);

  /* podsjetnici */
  const imaPodsjetnike = await citaj("podsjetnici?select=tekst");
  const noviPodsjetnici = PODSJETNICI
    .filter((p) => !imaPodsjetnike.some((x) => x.tekst === p.tekst))
    .map((p) => ({
      klijent_id: p.klijent ? idKlijenta(p.klijent) : null,
      radnja: p.radnja,
      vrsta: p.vrsta,
      tekst: p.tekst,
      kada: p.kada(),
    }));
  if (noviPodsjetnici.length) await upisi("podsjetnici", noviPodsjetnici);
  console.log(`podsjetnici: +${noviPodsjetnici.length}`);

  /* pisma */
  const imaPisma = await citaj("pisma?select=klijent_id");
  const novaPisma = PISMA
    .map((p) => ({ klijent_id: idKlijenta(p.klijent), status: p.status, poslano: `${godina}-12-01`, biljeska: p.biljeska }))
    .filter((p) => p.klijent_id && !imaPisma.some((x) => x.klijent_id === p.klijent_id));
  if (novaPisma.length) await upisi("pisma", novaPisma);
  console.log(`pisma: +${novaPisma.length}`);
}

glavno().catch((e) => {
  console.error(e.message);
  process.exit(1);
});

/*
 * Brisanje primjera — u Supabase SQL editoru:
 *
 *   delete from pisma;
 *   delete from podsjetnici;
 *   delete from ponude;
 *   delete from poslovi;        -- stavke, financije i zapisi padaju s njim
 *   delete from klijenti where naziv in (
 *     'TRI D Property Consulting','Z Centar','Poslovni Park Zagreb',
 *     'VGP Park Lučko','Kuehne+Nagel','Galleria Business Center','Metod Bertoša'
 *   );
 */
