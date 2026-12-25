import { bazaNaPosluzitelju } from "@/lib/supabase/posluzitelj";
import {
  ZONA,
  danUZagrebu,
  euri,
  inicijali,
  kadaTekst,
  satUZagrebu,
  stanjeOd,
  trajanjeTekst,
  type Stanje,
} from "./vrijeme";

/**
 * Citanje portala iz baze.
 *
 * Sve ide preko prijavljenog korisnika, pa pravila u bazi same odlucuju
 * sto ce se vratiti. Posebno vrijedi za novac: posao_financije radnik
 * ne smije citati, pa mu spojeni upit za tu tablicu vrati prazno i
 * iznos ostane prazan string. Nigdje u zaslonima nema provjere uloge —
 * ne treba je, jer baza ne da podatak koji bi se skrivao.
 */

export type Posao = {
  id: string;
  ini: string;
  ime: string;
  opis: string;
  kada: string;
  /** Prazno kad iznos nije dostupan — radniku uvijek. */
  iznos: string;
  telefon: string;
  stanje: Stanje;
};

type RedPosla = {
  id: string;
  usluga: string;
  adresa: string | null;
  opseg: string | null;
  termin: string | null;
  trajanje_min: number | null;
  stanje: string;
  biljeske: string | null;
  klijenti: {
    naziv: string;
    osoba: string | null;
    telefon: string | null;
    adresa: string | null;
  } | null;
  posao_financije: {
    vrijednost_cents: number | null;
    troskovi_cents: number | null;
    ponuda_stanje: string | null;
    ponuda_broj: string | null;
    ponuda_datum: string | null;
  } | null;
};

const POLJA = `
  id, usluga, adresa, opseg, termin, trajanje_min, stanje, biljeske,
  klijenti ( naziv, osoba, telefon, adresa ),
  posao_financije ( vrijednost_cents, troskovi_cents, ponuda_stanje, ponuda_broj, ponuda_datum )
`;

/**
 * Na kartici ide ime osobe ako je poznata, inace naziv tvrtke — tako
 * je u dizajnu: "Mato Matic", a ispod "Ventus Vires d.o.o. · garaza".
 */
function imeIOpis(r: RedPosla): { ime: string; opis: string } {
  const tvrtka = r.klijenti?.naziv ?? "Bez klijenta";
  const osoba = r.klijenti?.osoba;
  const mjesto = r.adresa ?? r.klijenti?.adresa;

  if (osoba) {
    return {
      ime: osoba,
      opis: [tvrtka, r.usluga, mjesto].filter(Boolean).join(" · "),
    };
  }
  return { ime: tvrtka, opis: [r.usluga, mjesto].filter(Boolean).join(" · ") };
}

function uPosao(r: RedPosla, sada: Date): Posao {
  const { ime, opis } = imeIOpis(r);
  const termin = r.termin ? new Date(r.termin) : null;

  return {
    id: r.id,
    ini: inicijali(ime),
    ime,
    opis,
    kada: termin ? kadaTekst(termin, sada) : "Bez termina",
    iznos: euri(r.posao_financije?.vrijednost_cents),
    telefon: r.klijenti?.telefon ?? "",
    stanje: termin ? stanjeOd(termin, sada) : "uskoro",
  };
}

/** Poslovi za "Danas": sve sto nije gotovo ni otkazano, po terminu. */
export async function dohvatiPoslove(): Promise<Posao[]> {
  const baza = await bazaNaPosluzitelju();
  const sada = new Date();

  const { data, error } = await baza
    .from("poslovi")
    .select(POLJA)
    .not("stanje", "in", "(gotov,otkazan)")
    .order("termin", { ascending: true, nullsFirst: false });

  if (error) throw error;
  return ((data ?? []) as unknown as RedPosla[]).map((r) => uPosao(r, sada));
}

/** Zbroj iznosa danasnjih poslova. Prazno kad se iznosi ne vide. */
export async function zbrojDanas(): Promise<string> {
  const baza = await bazaNaPosluzitelju();
  const danas = danUZagrebu(new Date());

  const { data } = await baza
    .from("poslovi")
    .select("termin, posao_financije ( vrijednost_cents )")
    .not("stanje", "in", "(gotov,otkazan)");

  const redovi = (data ?? []) as unknown as {
    termin: string | null;
    posao_financije: { vrijednost_cents: number | null } | null;
  }[];

  let centi = 0;
  let imaIjedan = false;
  for (const r of redovi) {
    if (!r.termin || danUZagrebu(new Date(r.termin)) !== danas) continue;
    const v = r.posao_financije?.vrijednost_cents;
    if (v != null) {
      centi += v;
      imaIjedan = true;
    }
  }
  return imaIjedan ? euri(centi) : "";
}

/* ------------------------------------------------------------------ */
/* Detalj posla                                                        */
/* ------------------------------------------------------------------ */

export type Stavka = {
  id: string;
  naziv: string;
  vrsta: string;
  cijena: string;
  gotovo: boolean;
};

export type Zapis = { datum: string; vrsta: "poziv" | "poruka"; tekst: string };

export type Detalj = {
  tvrtka: string;
  osoba?: string;
  adresa?: string;
  usluga?: string;
  opseg?: string;
  termin?: string;
  trajanje?: string;
  ekipa?: string[];
  ponuda?: "poslana" | "prihvacena" | "naplacena";
  ponudaBiljeska?: string;
  troskovi?: string;
  ostaje?: string;
  biljeske?: string;
  stavke: Stavka[];
  povijest: Zapis[];
  /*
   * Ovo troje zaslon zna prikazati, ali baza jos nema gdje to drzati:
   * fotografije nemaju tablicu, cijena po kvadratu trazi kvadraturu
   * koja se nigdje ne upisuje, a veza s kalendarom nije napravljena.
   * Stoje kao neobavezna polja da zaslon ostane isti kad se dodaju.
   */
  fotografije?: string[];
  poKvadratu?: string;
  uKalendaru?: boolean;
};

const NAZIV_STAVKE: Record<string, string> = {
  zadatak: "Zadatak",
  materijal: "Materijal",
  trosak: "Trošak",
  oprema: "Oprema",
};

/** Vraca i karticu i detalj, jer zaslon treba oboje. */
export async function dohvatiDetalj(
  id: string,
): Promise<{ posao: Posao; detalj: Detalj } | null> {
  const baza = await bazaNaPosluzitelju();

  const { data } = await baza.from("poslovi").select(POLJA).eq("id", id).maybeSingle();
  if (!data) return null;
  const r = data as unknown as RedPosla;
  const posao = uPosao(r, new Date());

  const [{ data: stavke }, { data: zapisi }, { data: ekipa }] = await Promise.all([
    baza.from("stavke").select("*").eq("posao_id", id).order("redoslijed"),
    baza
      .from("kontakt_zapisi")
      .select("vrsta, tekst, datum")
      .eq("posao_id", id)
      .order("datum", { ascending: false }),
    baza.from("posao_radnici").select("profili ( ime )").eq("posao_id", id),
  ]);

  const termin = r.termin ? new Date(r.termin) : null;
  const f = r.posao_financije;

  // Ostaje = vrijednost minus troskovi. Oboje je vidljivo samo vlasniku.
  const ostaje =
    f?.vrijednost_cents != null
      ? euri(f.vrijednost_cents - (f.troskovi_cents ?? 0))
      : undefined;

  const detalj: Detalj = {
    tvrtka: r.klijenti?.naziv ?? "Bez klijenta",
    osoba: r.klijenti?.osoba ?? undefined,
    adresa: r.adresa ?? r.klijenti?.adresa ?? undefined,
    usluga: r.usluga,
    opseg: r.opseg ?? undefined,
    termin: termin
      ? termin.toLocaleString("hr-HR", {
          timeZone: ZONA,
          weekday: "long",
          day: "numeric",
          month: "long",
          hour: "2-digit",
          minute: "2-digit",
        })
      : undefined,
    trajanje: r.trajanje_min ? `Traje ${trajanjeTekst(r.trajanje_min)}` : undefined,
    ekipa:
      (ekipa as unknown as { profili: { ime: string } | null }[] | null)
        ?.map((e) => e.profili?.ime)
        .filter((x): x is string => Boolean(x)) ?? undefined,
    ponuda: (f?.ponuda_stanje as Detalj["ponuda"]) ?? undefined,
    ponudaBiljeska:
      f?.ponuda_broj && f?.ponuda_datum
        ? `Ponuda ${f.ponuda_broj} od ${new Date(f.ponuda_datum).toLocaleDateString("hr-HR", { timeZone: ZONA, day: "numeric", month: "long" })}`
        : undefined,
    troskovi: euri(f?.troskovi_cents) || undefined,
    ostaje,
    biljeske: r.biljeske ?? undefined,
    stavke: (
      (stavke ?? []) as {
        id: string;
        naziv: string;
        vrsta: string;
        cijena_cents: number | null;
        gotovo: boolean;
      }[]
    ).map((s) => ({
      id: s.id,
      naziv: s.naziv,
      vrsta: NAZIV_STAVKE[s.vrsta] ?? s.vrsta,
      cijena: euri(s.cijena_cents),
      gotovo: s.gotovo,
    })),
    povijest: (
      (zapisi ?? []) as { vrsta: string; tekst: string; datum: string }[]
    ).map((z) => ({
      datum: new Date(z.datum).toLocaleDateString("hr-HR", {
        timeZone: ZONA,
        day: "numeric",
        month: "long",
      }),
      vrsta: z.vrsta === "poziv" ? "poziv" : "poruka",
      tekst: z.tekst,
    })),
  };

  return { posao, detalj };
}

/* ------------------------------------------------------------------ */
/* Ostali zasloni                                                      */
/* ------------------------------------------------------------------ */

export type Klijent = { id: string; ini: string; ime: string; opis: string; promet: string };

export async function dohvatiKlijente(): Promise<Klijent[]> {
  const baza = await bazaNaPosluzitelju();

  const { data } = await baza
    .from("klijenti")
    .select("id, naziv, osoba, adresa, biljeska, poslovi ( posao_financije ( vrijednost_cents ) )")
    .order("naziv");

  return (
    (data ?? []) as unknown as {
      id: string;
      naziv: string;
      osoba: string | null;
      adresa: string | null;
      biljeska: string | null;
      poslovi: { posao_financije: { vrijednost_cents: number | null } | null }[];
    }[]
  ).map((k) => {
    const centi = k.poslovi
      .map((p) => p.posao_financije?.vrijednost_cents)
      .filter((v): v is number => v != null)
      .reduce((a, b) => a + b, 0);

    return {
      id: k.id,
      ini: inicijali(k.naziv),
      ime: k.naziv,
      opis: [k.osoba, k.adresa, k.biljeska].filter(Boolean).join(" · "),
      promet: centi > 0 ? euri(centi) : "",
    };
  });
}

/* "javljeno" dolazi od pisama, ostalo od podsjetnika — dijele oznake. */
export type Vrsta =
  | "klijent"
  | "posao"
  | "suradnja"
  | "nazvati"
  | "ceka"
  | "javljeno";
export type Radnja = "nazvati" | "cuti" | "vidjeti";

export type Podsjetnik = {
  id: string;
  ini: string;
  ime: string;
  opis: string;
  vrsta: Vrsta;
  radnja: Radnja;
  kad: string;
  hitno: boolean;
  telefon: string;
};

export async function dohvatiPodsjetnike(): Promise<Podsjetnik[]> {
  const baza = await bazaNaPosluzitelju();
  const sada = new Date();

  const { data } = await baza
    .from("podsjetnici")
    .select("id, tekst, kada, radnja, vrsta, klijenti ( naziv, telefon )")
    .eq("gotovo", false)
    .order("kada");

  return (
    (data ?? []) as unknown as {
      id: string;
      tekst: string | null;
      kada: string;
      radnja: string;
      vrsta: string | null;
      klijenti: { naziv: string; telefon: string | null } | null;
    }[]
  ).map((p) => {
    const kada = new Date(p.kada);
    const danas = danUZagrebu(kada) === danUZagrebu(sada);

    return {
      id: p.id,
      ini: inicijali(p.klijenti?.naziv ?? p.tekst ?? "?"),
      ime: p.klijenti?.naziv ?? "Bez klijenta",
      opis: p.tekst ?? "",
      vrsta: (p.vrsta as Vrsta) ?? "klijent",
      radnja: (p.radnja as Radnja) ?? "nazvati",
      kad: danas
        ? `Danas ${satUZagrebu(kada)}`
        : kada.toLocaleDateString("hr-HR", {
            timeZone: ZONA,
            weekday: "short",
            day: "numeric",
            month: "short",
          }),
      // Hitno je sve sto je danas ili je vec proslo.
      hitno: kada.getTime() <= sada.getTime() || danas,
      telefon: p.klijenti?.telefon ?? "",
    };
  });
}

export type StatusPisma = "ceka" | "nazvati" | "javljeno";

export type Pismo = {
  id: string;
  ini: string;
  ime: string;
  opis: string;
  status: StatusPisma;
  kad: string;
  telefon: string;
};

/** Poslane ponude koje cekaju odgovor. */
export async function dohvatiPisma(): Promise<Pismo[]> {
  const baza = await bazaNaPosluzitelju();

  const { data } = await baza
    .from("pisma")
    .select("id, status, poslano, biljeska, klijenti ( naziv, telefon, adresa )")
    .order("poslano", { ascending: false, nullsFirst: false });

  return (
    (data ?? []) as unknown as {
      id: string;
      status: string;
      poslano: string | null;
      biljeska: string | null;
      klijenti: { naziv: string; telefon: string | null; adresa: string | null } | null;
    }[]
  ).map((p) => ({
    id: p.id,
    ini: inicijali(p.klijenti?.naziv ?? "?"),
    ime: p.klijenti?.naziv ?? "Bez klijenta",
    opis: p.biljeska ?? p.klijenti?.adresa ?? "",
    status: (p.status as StatusPisma) ?? "ceka",
    kad: p.poslano
      ? new Date(p.poslano).toLocaleDateString("hr-HR", {
          timeZone: ZONA,
          day: "numeric",
          month: "short",
        })
      : "",
    telefon: p.klijenti?.telefon ?? "",
  }));
}

export type Dan = {
  dan: string;
  broj: string;
  poslovi: string;
  opis: string;
  iznos: string;
  danas: boolean;
};

export type Tjedan = {
  dani: Dan[];
  /** "25. prosinca – 31. prosinca" */
  raspon: string;
  /** Prazno kad se iznosi ne vide. */
  zbroj: string;
  broj: number;
};

/** Sedam dana od danas. Prazan dan ostaje u popisu, da se vidi rupa. */
export async function dohvatiTjedan(): Promise<Tjedan> {
  const baza = await bazaNaPosluzitelju();
  const sada = new Date();
  const kraj = new Date(sada.getTime() + 7 * 86_400_000);

  const { data } = await baza
    .from("poslovi")
    .select("termin, usluga, klijenti ( naziv ), posao_financije ( vrijednost_cents )")
    .not("stanje", "in", "(otkazan)")
    .gte("termin", sada.toISOString())
    .lte("termin", kraj.toISOString())
    .order("termin");

  const redovi = (data ?? []) as unknown as {
    termin: string;
    usluga: string;
    klijenti: { naziv: string } | null;
    posao_financije: { vrijednost_cents: number | null } | null;
  }[];

  const dani: Dan[] = [];
  let ukupnoCenti = 0;
  let imaIznosa = false;

  for (let i = 0; i < 7; i++) {
    const d = new Date(sada.getTime() + i * 86_400_000);
    const kljuc = danUZagrebu(d);
    const tog = redovi.filter((r) => danUZagrebu(new Date(r.termin)) === kljuc);

    const centi = tog
      .map((r) => r.posao_financije?.vrijednost_cents)
      .filter((v): v is number => v != null)
      .reduce((a, b) => a + b, 0);

    if (centi > 0) {
      ukupnoCenti += centi;
      imaIznosa = true;
    }

    dani.push({
      dan: d.toLocaleDateString("hr-HR", { timeZone: ZONA, weekday: "short" }).toUpperCase().replace(".", ""),
      broj: d.toLocaleDateString("hr-HR", { timeZone: ZONA, day: "numeric" }).replace(".", ""),
      poslovi: tog.length
        ? tog.map((r) => r.klijenti?.naziv ?? "Posao").join(", ")
        : "Slobodno",
      opis: tog.length ? tog.map((r) => r.usluga).join(" · ") : "Dodaj posao tipkom AI",
      iznos: centi > 0 ? euri(centi) : "",
      danas: i === 0,
    });
  }

  const prvi = sada;
  const zadnji = new Date(sada.getTime() + 6 * 86_400_000);
  const uTekst = (d: Date) =>
    d.toLocaleDateString("hr-HR", { timeZone: ZONA, day: "numeric", month: "long" });

  return {
    dani,
    raspon: `${uTekst(prvi)} – ${uTekst(zadnji)}`,
    zbroj: imaIznosa ? euri(ukupnoCenti) : "",
    broj: redovi.length,
  };
}

export type VrstaPonude = "garaza" | "stubiste" | "ostalo";

export type Ponuda = {
  id: string;
  broj: string;
  klijent: string;
  opis: string;
  /** Kratko, za karticu: "18. pro". */
  datum: string;
  /** Puni datum, da popis moze filtrirati po razdoblju. */
  dan: string;
  /** Cijeli euri. 0 znaci da iznos jos nije upisan. */
  iznos: number;
  vrsta: VrstaPonude;
};

export async function dohvatiPonude(): Promise<Ponuda[]> {
  const baza = await bazaNaPosluzitelju();

  const { data } = await baza
    .from("ponude")
    .select("id, broj, iznos_cents, datum, vrsta, klijenti ( naziv ), poslovi ( usluga, adresa )")
    .order("datum", { ascending: false });

  return (
    (data ?? []) as unknown as {
      id: string;
      broj: string | null;
      iznos_cents: number | null;
      datum: string;
      vrsta: string | null;
      klijenti: { naziv: string } | null;
      poslovi: { usluga: string; adresa: string | null } | null;
    }[]
  ).map((p) => ({
    id: p.id,
    broj: p.broj ?? "—",
    klijent: p.klijenti?.naziv ?? "Bez klijenta",
    // Tablica ponuda nema opis; uzima se iz posla na koji se ponuda veze.
    opis: [p.poslovi?.usluga, p.poslovi?.adresa].filter(Boolean).join(", "),
    datum: new Date(p.datum).toLocaleDateString("hr-HR", {
      timeZone: ZONA,
      day: "numeric",
      month: "short",
    }),
    dan: p.datum,
    iznos: p.iznos_cents != null ? Math.round(p.iznos_cents / 100) : 0,
    vrsta: (p.vrsta as VrstaPonude) ?? "ostalo",
  }));
}

export type Ideja = { id: string; naslov: string; opis: string; oznaka: string };

export async function dohvatiIdeje(): Promise<Ideja[]> {
  const baza = await bazaNaPosluzitelju();
  const { data } = await baza
    .from("ideje")
    .select("id, naslov, opis, oznaka")
    .order("created_at", { ascending: false });

  return ((data ?? []) as { id: string; naslov: string; opis: string | null; oznaka: string | null }[]).map(
    (i) => ({ id: i.id, naslov: i.naslov, opis: i.opis ?? "", oznaka: i.oznaka ?? "" }),
  );
}

export type StanjeRadnika = "posao" | "voznja" | "slobodan";

export type Radnik = {
  id: string;
  ini: string;
  ime: string;
  /** Gdje je, ili kamo ide. "Nema zaduzenja" kad nema posla. */
  gdje: string;
  vrijeme: string;
  stanje: StanjeRadnika;
  telefon: string;
};

/**
 * Tko je gdje danas.
 *
 * Stanje se racuna iz termina, ne iz GPS-a — nitko se ne prati. "Na
 * poslu" znaci da je termin poceo i jos traje, "u voznji" da pocinje
 * unutar sat vremena. To je pretpostavka iz rasporeda, ne mjerenje, pa
 * je bolje gledati kao plan nego kao stanje na terenu.
 */
export async function dohvatiEkipu(): Promise<Radnik[]> {
  const baza = await bazaNaPosluzitelju();
  const sada = new Date();
  const danas = danUZagrebu(sada);

  const [{ data: ljudi }, { data: zaduzenja }] = await Promise.all([
    baza.from("profili").select("id, ime, uloga, telefon").order("ime"),
    baza
      .from("posao_radnici")
      .select("profil_id, poslovi ( termin, trajanje_min, adresa, klijenti ( naziv, adresa ) )"),
  ]);

  type Zaduzenje = {
    profil_id: string;
    poslovi: {
      termin: string | null;
      trajanje_min: number | null;
      adresa: string | null;
      klijenti: { naziv: string; adresa: string | null } | null;
    } | null;
  };

  const danasnja = ((zaduzenja ?? []) as unknown as Zaduzenje[]).filter(
    (z) => z.poslovi?.termin && danUZagrebu(new Date(z.poslovi.termin)) === danas,
  );

  return ((ljudi ?? []) as { id: string; ime: string; uloga: string; telefon: string | null }[]).map(
    (r) => {
      // Najblizi danasnji posao tog covjeka.
      const moji = danasnja
        .filter((z) => z.profil_id === r.id)
        .sort(
          (a, b) =>
            new Date(a.poslovi!.termin!).getTime() - new Date(b.poslovi!.termin!).getTime(),
        );
      const sljedeci = moji.find(
        (z) =>
          new Date(z.poslovi!.termin!).getTime() +
            (z.poslovi!.trajanje_min ?? 120) * 60_000 >
          sada.getTime(),
      );

      if (!sljedeci) {
        return {
          id: r.id,
          ini: inicijali(r.ime),
          ime: r.ime,
          gdje: moji.length ? "Gotov za danas" : "Nema zaduženja",
          vrijeme: "",
          stanje: "slobodan" as const,
          telefon: r.telefon ?? "",
        };
      }

      const posao = sljedeci.poslovi!;
      const pocetak = new Date(posao.termin!);
      const doPocetka = (pocetak.getTime() - sada.getTime()) / 60000;

      return {
        id: r.id,
        ini: inicijali(r.ime),
        ime: r.ime,
        gdje: [posao.klijenti?.naziv, posao.adresa ?? posao.klijenti?.adresa]
          .filter(Boolean)
          .join(" · "),
        vrijeme:
          doPocetka > 0
            ? `${satUZagrebu(pocetak)} · za ${trajanjeTekst(doPocetka)}`
            : `Od ${satUZagrebu(pocetak)}`,
        stanje: doPocetka <= 0 ? "posao" : doPocetka <= 60 ? "voznja" : "slobodan",
        telefon: r.telefon ?? "",
      };
    },
  );
}
