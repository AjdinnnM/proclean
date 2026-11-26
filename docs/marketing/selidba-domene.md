# Selidba s procleanzg.com na proclean.hr

Cilj: nova adresa, a da Google ne izgubi ništa od onoga što je stranica dosad
zaradila. Pozicije, ocjene, sve.

---

## Kako ovo uopće funkcionira

Zamisli da se seliš iz stana. Google je poštar. Ako se samo iseliš, pošta ide u
prazan stan i vraća se pošiljatelju — izgubio si je. Ako ostaviš **trajnu obavijest
o preseljenju**, poštar svu poštu nosi na novu adresu i nakon nekog vremena u svojoj
knjizi prepiše tvoju adresu u novu.

Ta obavijest se u internetskom svijetu zove **301 preusmjeravanje**. Riječ "trajno"
je važna — Googleu govori "nemoj više ni provjeravati staru, ova je nova prava",
i tek tada prenosi bodove sa stare adrese na novu.

Dvije stvari moraju biti točne:

1. **Svaka stranica mora voditi na svoju parnjakinju**, ne sve na naslovnicu.
   `procleanzg.com/usluge/garaza` → `proclean.hr/usluge/garaza`.
   Ako sve baciš na naslovnicu, Google to čita kao "te stranice su obrisane" i
   gubiš pozicije za garaže, stubišta, prozore — upravo ono za što si rangiran.

2. **Stara domena mora ostati plaćena i aktivna najmanje godinu dana.**
   Preusmjeravanje radi samo dok stara adresa postoji. Ako je pustiš da istekne,
   obavijest o preseljenju nestaje i sve pada.

---

## Što je već napravljeno u kodu

| Što | Gdje |
|---|---|
| Sve adrese povučene na jedno mjesto | [`src/lib/site-url.ts`](../../src/lib/site-url.ts) |
| 301 preusmjeravanje stare domene na novu, uz čuvanje putanje i `gclid`-a | [`src/middleware.ts`](../../src/middleware.ts) |
| Ukinutih 69 ručno upisanih adresa u 17 datoteka | cijeli `src/` |
| `metadataBase` — da relativne adrese u metapodacima rade | [`src/app/layout.tsx`](../../src/app/layout.tsx) |
| `/radnici` izričito zatvoren za Google | [`src/app/radnici/layout.tsx`](../../src/app/radnici/layout.tsx) |

**Prekidač je jedan redak.** U `src/lib/site-url.ts`:

```ts
export const SITE_URL = "https://www.procleanzg.com";   // ← prije
export const SITE_URL = "https://www.proclean.hr";      // ← poslije
```

Sve ostalo — canonical oznake, OpenGraph, sitemap, robots.txt, strukturirani
podaci, tekst u podnožju, preusmjeravanja — povuče se odavde samo.

Provjereno na dev serveru da radi u oba smjera:

```
procleanzg.com/usluge/garaza?gclid=TEST123
  → 301 → www.proclean.hr/usluge/garaza?gclid=TEST123   ✓ putanja i gclid sačuvani
www.proclean.hr/...        → 200, ne preusmjerava se     ✓
localhost, *.vercel.app    → 200, ne preusmjeravaju se   ✓ testiranje nije razbijeno
```

---

## Redoslijed. Ne preskačati korake.

### 1. Vercel — spoji novu domenu (ti)

Project → Settings → Domains → Add.
Dodaj **oba**: `proclean.hr` i `www.proclean.hr`.

Vercel će dati DNS zapise koje treba upisati kod registrara domene:

| Tip | Ime | Vrijednost |
|---|---|---|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

*(Vercel pokazuje točne vrijednosti — prepiši njihove, ne ove.)*

Čekaj dok ne piše **Valid Configuration**. Zna potrajati do nekoliko sati.

**Važno:** `procleanzg.com` ostaje spojen na isti projekt. Ne briši ga.
Preusmjeravanje ide kroz naš kod, pa ne diraj Vercelovu "Redirect to"
postavku — dvostruko preusmjeravanje usporava i zbunjuje Google.

### 2. Zamijeni jedan redak i objavi

Kad Vercel kaže da je domena valjana, javi — mijenjam `SITE_URL` i objavljujem.

### 3. Provjeri da preusmjeravanja stvarno rade

```bash
bash scripts/provjeri-selidbu.sh
```

Mora biti **301** i točna ciljna adresa na svakom retku. Ako je negdje 302,
Google to čita kao privremeno i **ne prenosi bodove**.

### 4. Google Search Console — prijavi preseljenje

Ovo je korak koji najviše ubrzava stvar.

1. Dodaj `proclean.hr` kao novo vlasništvo (Domain property, potvrda TXT zapisom)
2. Pošalji `https://www.proclean.hr/sitemap.xml`
3. Otvori **staro** vlasništvo `procleanzg.com` → ⚙️ Postavke → **Promjena adrese**
4. Odaberi novu domenu → Google sam provjeri preusmjeravanja → Potvrdi

Nakon toga Google prebacuje indeks u roku od nekoliko dana do par tjedana.
Bez ovog koraka ide puno sporije.

### 5. Ostalo što zna na tebe pokazivati

- [ ] **Google Ads** — završni URL-ovi u sve 3 kampanje i svi sitelinkovi.
      Preusmjeravanje bi ih spasilo, ali Ads ne voli preusmjeravanja i zna
      srezati ocjenu odredišne stranice. Promijeniti ručno.

      Provjereno u računu — ovi oglasi pokazuju staru domenu:

      | Kampanja | Prikazana putanja |
      |---|---|
      | Izgradnja | `procleanzg.com/ciscenje/nakon-radova` |
      | Garaže | `www.procleanzg.com/čišćenje/garaža` |
      | Stubišta | `www.procleanzg.com/stubista/zagreb` |
      | Stubišta | `www.procleanzg.com/zgrade/stubista` |
      | Stubišta | `www.procleanzg.com/stubista/ponuda` |

      Domenu u prikazanoj putanji Ads povlači iz završnog URL-a, pa je dovoljno
      promijeniti završni URL — prikazani dio se sredi sam. Sitelinkove treba
      posebno, oni imaju vlastite URL-ove.
- [ ] **Google Business Profile** — polje web stranice
- [ ] **Instagram** — link u opisu profila
- [ ] **Potpis u e-mailu**
- [ ] **Predlošci računa i ponuda**
- [ ] **GA4** — Administrator → Tokovi podataka → promijeni URL toka.
      *Povijesni podaci ostaju, mjerni ID `G-85VEGE6K4X` se ne mijenja.*
- [ ] **Google Ads oznaka** — ne dira se, ID računa ostaje `AW-18550352523`

### 6. Prva dva tjedna — što pratiti

| Gdje | Što gledaš | Kad je uredu |
|---|---|---|
| Search Console, novo vlasništvo | Broj indeksiranih stranica raste | ~15 stranica kroz 2–3 tjedna |
| Search Console, staro vlasništvo | Broj pada | zrcali rast novog |
| Search Console → Pokrivenost | Greške puzanja | 0 |
| GA4 | Organski promet | kratak pad pa povratak kroz 2–4 tjedna |

**Kratkotrajan pad prometa je normalan.** Ako nakon 6 tjedana nije natrag na staroj
razini, nešto nije u redu — javi se.

---

## Što napraviti ako nešto pođe po zlu

Vraćanje je jednostavno: vrati `SITE_URL` na `https://www.procleanzg.com` i objavi.
Stara domena i dalje postoji i radi, pa se sve vraća na staro u minuti.
U Search Consoleu poništi "Promjenu adrese".
