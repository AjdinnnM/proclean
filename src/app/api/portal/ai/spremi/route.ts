import { NextResponse } from "next/server";
import { bazaNaPosluzitelju } from "@/lib/supabase/posluzitelj";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Sprema ono sto je covjek potvrdio na AI zaslonu.
 *
 * Ide preko prijavljenog korisnika, ne preko tajnog kljuca. Tako pravila
 * u bazi i dalje vrijede: radnik ne moze ovim putem upisati ponudu ni
 * vrijednost posla, cak ni ako posalje rucno slozen zahtjev.
 */

type Stavka = {
  naziv: string;
  vrsta: "zadatak" | "materijal" | "trosak" | "oprema";
  cijena_eur: number | null;
};

type Razumio = {
  vrsta: string;
  sazetak: string;
  klijent: string | null;
  osoba: string | null;
  telefon: string | null;
  adresa: string | null;
  usluga: string | null;
  opseg: string | null;
  termin: string | null;
  trajanje_min: number | null;
  vrijednost_eur: number | null;
  biljeska: string | null;
  stavke: Stavka[];
};

/** Eure u cente, da se u bazi ne drzi decimalni novac. */
function uCente(eur: number | null): number | null {
  return eur === null ? null : Math.round(eur * 100);
}

/**
 * Nade klijenta po nazivu ili ga otvori.
 *
 * Trazi bez obzira na velika slova, da "armus d.o.o." ne napravi drugog
 * klijenta pokraj "Armus d.o.o.".
 */
async function nadiIliOtvoriKlijenta(
  baza: SupabaseClient,
  r: Razumio,
): Promise<string | null> {
  if (!r.klijent) return null;

  const { data: postoji } = await baza
    .from("klijenti")
    .select("id")
    .ilike("naziv", r.klijent)
    .maybeSingle();

  if (postoji) return postoji.id as string;

  const { data: novi, error } = await baza
    .from("klijenti")
    .insert({
      naziv: r.klijent,
      osoba: r.osoba,
      telefon: r.telefon,
      adresa: r.adresa,
      biljeska: r.vrsta === "klijent" ? r.biljeska : null,
    })
    .select("id")
    .single();

  if (error) throw error;
  return novi.id as string;
}

export async function POST(request: Request) {
  const baza = await bazaNaPosluzitelju();
  const {
    data: { user },
  } = await baza.auth.getUser();

  if (!user) {
    return NextResponse.json({ greska: "Nisi prijavljen." }, { status: 401 });
  }

  let r: Razumio;
  try {
    ({ razumio: r } = await request.json());
    if (!r?.vrsta) throw new Error();
  } catch {
    return NextResponse.json({ greska: "Neispravan zahtjev." }, { status: 400 });
  }

  try {
    const klijentId = await nadiIliOtvoriKlijenta(baza, r);

    switch (r.vrsta) {
      case "klijent": {
        if (!klijentId) {
          return NextResponse.json(
            { greska: "Nije jasno tko je klijent." },
            { status: 400 },
          );
        }
        return NextResponse.json({ poruka: "Klijent spremljen.", kamo: "/portal/klijenti" });
      }

      case "posao": {
        const { data: posao, error } = await baza
          .from("poslovi")
          .insert({
            klijent_id: klijentId,
            usluga: r.usluga ?? "Čišćenje",
            adresa: r.adresa,
            opseg: r.opseg,
            termin: r.termin,
            trajanje_min: r.trajanje_min,
            biljeske: r.biljeska,
          })
          .select("id")
          .single();

        if (error) throw error;

        if (r.stavke.length > 0) {
          const { error: g } = await baza.from("stavke").insert(
            r.stavke.map((s, i) => ({
              posao_id: posao.id,
              naziv: s.naziv,
              vrsta: s.vrsta,
              cijena_cents: uCente(s.cijena_eur),
              redoslijed: i,
            })),
          );
          if (g) throw g;
        }

        /*
         * Vrijednost ide u zasebnu tablicu. Ako je upisuje radnik,
         * pravila je odbiju — posao ostaje, iznos ne. To je namjerno:
         * bolje posao bez iznosa nego iznos koji radnik vidi.
         */
        if (r.vrijednost_eur !== null) {
          await baza.from("posao_financije").insert({
            posao_id: posao.id,
            vrijednost_cents: uCente(r.vrijednost_eur),
          });
        }

        return NextResponse.json({ poruka: "Posao spremljen.", kamo: "/portal" });
      }

      case "podsjetnik": {
        /*
         * Podsjetnik nema svoje stavke u bazi, a AI ih zna izvuci:
         * "treba sredstvo za odmascivanje, stroj i dogovoriti rampu" je
         * podsjetnik s tri stavke. Bez ovoga bi se tiho izgubile, pa se
         * dopisuju u tekst.
         */
        const popis = r.stavke.map((s) => `· ${s.naziv}`).join("\n");
        const tekst = [r.biljeska ?? r.sazetak, popis]
          .filter(Boolean)
          .join("\n");

        const { error } = await baza.from("podsjetnici").insert({
          klijent_id: klijentId,
          tekst,
          // Bez izgovorenog vremena, podsjetnik ide na sada — da ne nestane.
          kada: r.termin ?? new Date().toISOString(),
        });
        if (error) throw error;
        return NextResponse.json({
          poruka: "Podsjetnik spremljen.",
          kamo: "/portal/podsjetnici",
        });
      }

      case "ponuda": {
        const { error } = await baza.from("ponude").insert({
          klijent_id: klijentId,
          iznos_cents: uCente(r.vrijednost_eur),
          sadrzaj: { opseg: r.opseg, usluga: r.usluga, stavke: r.stavke },
        });
        if (error) throw error;
        return NextResponse.json({ poruka: "Ponuda spremljena.", kamo: "/portal/ponude" });
      }

      case "biljeska": {
        const { error } = await baza.from("kontakt_zapisi").insert({
          klijent_id: klijentId,
          vrsta: "ai",
          tekst: r.biljeska ?? r.sazetak,
        });
        if (error) throw error;
        return NextResponse.json({ poruka: "Bilješka spremljena.", kamo: "/portal/klijenti" });
      }

      case "ideja": {
        const { error } = await baza.from("ideje").insert({
          naslov: r.sazetak,
          opis: r.biljeska,
        });
        if (error) throw error;
        return NextResponse.json({ poruka: "Ideja spremljena.", kamo: "/portal/ideje" });
      }

      default:
        return NextResponse.json(
          { greska: "Ne znam gdje bih ovo spremio." },
          { status: 400 },
        );
    }
  } catch (greska) {
    /*
     * Najcesci uzrok ovdje nije kvar nego pravilo: radnik je pokusao
     * upisati nesto sto ne smije. Postgres to javlja kao 42501.
     */
    const kod = (greska as { code?: string })?.code;
    if (kod === "42501") {
      return NextResponse.json(
        { greska: "Nemaš ovlasti za ovo." },
        { status: 403 },
      );
    }
    console.error("AI spremanje:", greska);
    return NextResponse.json({ greska: "Spremanje nije uspjelo." }, { status: 500 });
  }
}
