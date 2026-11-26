# Praćenje konverzija — što upisati i kako testirati

Kod je gotov, ali **još ne radi** dok ne upišeš pet vrijednosti iz Google Adsa.
Sve idu u jednu datoteku: `src/config/tracking.ts`. Nigdje drugdje nema brojeva.

---

## 1. Gdje naći vrijednosti

### GOOGLE_ADS_ID

Google Ads → gore desno, pored naziva računa. Format `AW-123456789`.
Nije isto što i broj računa (350-589-3731) — to je drugi broj.

### Četiri labele konverzija

Prvo moraš **napraviti četiri radnje konverzije**:

**Alati → Mjerenje → Konverzije → + Nova radnja konverzije → Web-lokacija**

Kad traži web-lokaciju, upiši domenu i odaberi **„Dodaj oznaku sam“**
(ne Google tag preko stranice — oznaka je već u kodu).

Napravi ove četiri:

| Naziv radnje | Kategorija | Vrijednost | Broji |
|---|---|---|---|
| Klik na telefon | Kontakt ili Poziv | bez vrijednosti | Svaku |
| Klik na WhatsApp | Kontakt | bez vrijednosti | Svaku |
| Klik na e-poštu | Kontakt | bez vrijednosti | Jednu |
| Poslan obrazac | Slanje obrasca | bez vrijednosti | Jednu |

Nakon izrade svake, otvori je → **Postavi oznaku sam** → u prikazanom kodu
potraži redak `send_to`. Ono što piše iza njega je labela:

```
gtag('event', 'conversion', {'send_to': 'AW-123456789/AbCdEfGhIj'});
                                         └─── ovo kopiraš ───┘
```

### Upiši u `src/config/tracking.ts`

```ts
export const GOOGLE_ADS_ID       = "AW-123456789";
export const CONVERSION_PHONE    = "AW-123456789/AbCdEfGhIj";
export const CONVERSION_WHATSAPP = "AW-123456789/KlMnOpQrSt";
export const CONVERSION_EMAIL    = "AW-123456789/UvWxYzAbCd";
export const CONVERSION_FORM     = "AW-123456789/EfGhIjKlMn";
```

`GA4_ID` je već ispravan (`G-85VEGE6K4X`), ne diraj ga.

> Dok stoje `XXXX` placeholderi, kod **namjerno ne šalje ništa u Ads**, da se ne
> bilježe konverzije na nepostojeći račun. GA4 događaji rade i prije toga.

---

## 2. Kako testirati

### Prije puštanja uživo

Tag se **ne učitava na localhostu** — namjerno, jer je dev promet dosad ulazio u
Analytics kao stvarni (zato ti je kanal „Direct“ bio napuhan: 71 sesija, 14 %
angažmana, 10 sekundi).

Testira se na **Vercel preview adresi** ili na produkciji.

### Google Tag Assistant

1. Otvori `tagassistant.google.com` → **Add domain**
2. Upiši adresu stranice → otvori se prozor s oznakom „Debug“
3. Na stranici klikni **Prihvati sve** u banneru za kolačiće
4. Klikni broj telefona, pa WhatsApp, pa pošalji probni obrazac
5. U Tag Assistantu lijevo moraš vidjeti:

```
click_to_call      ← klik na telefon
whatsapp_click     ← klik na WhatsApp
email_click        ← klik na mail
generate_lead      ← poslan obrazac
conversion         ← po jedan uz svaki od gornjih (kad su labele upisane)
```

6. Klikni na `conversion` i provjeri da `send_to` ima pravu labelu.

### Provjera pristanka

Prije klika na „Prihvati sve“ u Tag Assistantu mora pisati da su
`ad_storage` i `analytics_storage` = **denied**. Nakon klika → **granted**.
Ako su granted odmah, Consent Mode ne radi.

### U Google Adsu

**Alati → Mjerenje → Konverzije**

- Prvih par sati: status **„Nema nedavnih konverzija“** — normalno
- Nakon prvog pravog klika: **„Bilježi konverzije“**
- Podaci kasne **3 do 24 sata**. Nemoj paničariti prvi dan.

---

## 3. Što je napravljeno

**Consent Mode v2** — sve odbijeno dok korisnik ne pritisne „Prihvati sve“.
Banner je iznad fiksne trake za poziv na mobitelu, ne prekriva je.
Izbor se pamti; „Samo nužni“ znači da Google ne dobiva ništa.

**Centralno hvatanje klikova** — jedan slušač na cijeloj stranici hvata sve
`tel:`, `wa.me` i `mailto:` linkove. Ima ih 61. Radi i na gumbima koji se tek
kasnije dodaju — ne treba dirati svaki pojedinačno.

**Obrazac se broji samo kad je slanje stvarno uspjelo**, ne na klik gumba.
Provjereno: kad poslužitelj vrati grešku, konverzija se ne okida.

**gclid i UTM oznake** čuvaju se 90 dana i šalju se skriveno uz obrazac.
U mailu koji ti stiže pojavit će se narančasti okvir:

```
📣 Upit je stigao s oglasa
Google Ads klik · kampanja: garaze · ključna riječ: strojno čišćenje garaža
```

Tako odmah vidiš koji oglas i koja riječ su donijeli upit.

**Tag se učitava asinkrono** i ne usporava stranicu.

---

## 4. Provjereno u pregledniku

| Test | Rezultat |
|---|---|
| Banner se prikazuje i ne prekriva gumb za poziv | 84 px razmaka ✓ |
| „Prihvati sve“ → consent update granted | ✓ |
| Izbor se pamti u localStorage | ✓ |
| Klik na telefon / WhatsApp / mail | sva tri događaja ✓ |
| gclid i UTM spremljeni iz URL-a | ✓ |
| Obrazac šalje oznake uz podatke | ✓ |
| Konverzija NE okida kad slanje padne | ✓ |
| Tag se ne učitava na localhostu | ✓ |
