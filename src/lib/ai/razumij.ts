import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";

/**
 * Pretvaranje izgovorene recenice u strukturu.
 *
 * Stoji odvojeno od rute da se moze pozvati i iz skripte, bez
 * preglednika i bez prijave — inace se hrvatski padezi i datumi ne daju
 * provjeriti prije nego ih vidi covjek.
 */

const Stavka = z.object({
  naziv: z.string(),
  vrsta: z.enum(["zadatak", "materijal", "trosak", "oprema"]),
  cijena_eur: z.number().nullable(),
});

const Razumio = z.object({
  vrsta: z.enum([
    "posao",
    "klijent",
    "podsjetnik",
    "ponuda",
    "biljeska",
    "ideja",
    "nejasno",
  ]),
  /** Jedna recenica na hrvatskom: sto je razumio. Ide na karticu za potvrdu. */
  sazetak: z.string(),
  klijent: z.string().nullable(),
  osoba: z.string().nullable(),
  telefon: z.string().nullable(),
  adresa: z.string().nullable(),
  usluga: z.string().nullable(),
  opseg: z.string().nullable(),
  /** ISO 8601 s vremenskom zonom, npr. 2026-12-26T09:00:00+01:00. */
  termin: z.string().nullable(),
  trajanje_min: z.number().nullable(),
  vrijednost_eur: z.number().nullable(),
  biljeska: z.string().nullable(),
  stavke: z.array(Stavka),
  /** Sto nije uspio razabrati — pokazuje se covjeku da dopuni. */
  nejasno: z.array(z.string()),
});

function uputa() {
  const sada = new Date();
  const danas = sada.toLocaleDateString("hr-HR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Zagreb",
  });

  return `Radis za Pro Clean, firmu za ciscenje u Zagrebu. Cisti stubista,
garaze, poslovne prostore, stanove, pere prozore i cisti nakon izgradnje.

Vlasnik ti govori jednu recenicu, cesto diktiranu u autu. Pretvori je u
strukturu.

Danas je ${danas}. Vremenska zona je Europe/Zagreb. Termine racunaj od
toga: "sutra u 9" je sutrasnji datum u 09:00, "u ponedjeljak" je prvi
sljedeci ponedjeljak. Termin pisi kao ISO 8601 s pomakom zone.

Vrste:
  posao       — novi termin kod klijenta
  klijent     — novi klijent, bez termina
  podsjetnik  — da nekoga nazove ili nesto provjeri
  ponuda      — treba napraviti ponudu
  biljeska    — zapazanje o klijentu, bez radnje
  ideja       — ideja za firmu ili aplikaciju
  nejasno     — ne razabires sto trazi

Pravila:
- Ne izmisljaj. Sto nije receno, ostavi null. Posebno telefon, cijenu i
  adresu — kriv podatak je gori od praznog.
- Iznose uvijek u eurima, kao broj. "2000 eura" je 2000. "2 tisuce" je
  2000.
- Materijal i zadatke koje spomene stavi u stavke.
- sazetak pisi na hrvatskom, jednom recenicom, u prvom licu: "Dodajem
  posao kod Jolly AUTOline sutra u 9." Tu recenicu covjek cita prije
  nego potvrdi, pa neka bude tocna, ne uljepsana.
- U nejasno nabroji sto bi trebalo dopuniti, kratko: "nije receno koliko
  traje", "nema cijene".
- Imena klijenata su hrvatska i cesto u padezu. "Nazovi Sinisu Dadica"
  znaci klijent "Sinisa Dadic".`;
}

export type Razumio = z.infer<typeof Razumio>;

/** Baca Anthropicove greske dalje; ruta ih prevodi u odgovor. */
export async function razumij(recenica: string) {
  return new Anthropic().messages.parse({
    model: "claude-opus-5-6",
    /*
     * Razmisljanje se na ovom modelu ne gasi i trosi iz max_tokens, pa
     * mora biti prostora iako je sam odgovor malen.
     */
    max_tokens: 16000,
    output_config: {
      // Datumi i padezi traze malo racuna; "low" ih je promasivao.
      effort: "medium",
      format: zodOutputFormat(Razumio),
    },
    system: uputa(),
    messages: [{ role: "user", content: recenica.trim().slice(0, 2000) }],
  });
}
