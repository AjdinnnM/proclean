# Prompt za Claude Design — iOS aplikacija Pro Clean

Kopiraj sve ispod crte i pošalji u Claude Design.

---

Dizajniraj **iOS aplikaciju za iPhone** za malu tvrtku za čišćenje **Pro Clean** iz Zagreba. Aplikacija je interni alat za vlasnika i voditelja — nije za klijente. Zamjenjuje sadašnji web portal za radnike.

Sve je **na hrvatskom jeziku**.

## Tko je koristi i kada

Vlasnik je cijeli dan na terenu, u autu ili u garaži koju se pere. Telefon vadi u rukavicama, na suncu, s jednom rukom. Aplikaciju otvara na deset sekundi između dva posla.

To je jedino što je bitno za dizajn: **u te tri sekunde mora vidjeti s kim se treba čuti, kada, i koliko taj posao vrijedi.** Sve ostalo je sporedno.

## Najvažniji zahtjev — početni zaslon su podsjetnici

Kad otvori aplikaciju, **prvo i bez ijednog klika** vidi popis onoga što danas treba napraviti. Ne nadzornu ploču sa statistikama, ne izbornik, ne pozdrav — nego popis.

Svaka stavka na tom popisu nosi tri podatka, i sva tri moraju biti čitljiva iz ruke u pokretu:

1. **S kim** — ime osobe i tvrtke, s fotografijom ili inicijalima
2. **Kada** — vrijeme, i koliko je to blizu sada (npr. „za 40 min", „sutra u 9")
3. **Koliko** — vrijednost posla u eurima, istaknuto

Uz svaku stavku ide gumb za poziv koji odmah zove — bez otvaranja detalja. To je najčešća radnja u cijeloj aplikaciji, pa neka bude najlakša.

Razlikuj vizualno tri stanja: **kasni** (prošlo vrijeme, nije obavljeno), **danas**, i **uskoro**. Ono što kasni ide na vrh i mora bosti u oči.

## Zaslon s detaljima posla

Kad otvori pojedini posao, vidi:

- Klijent, adresa, i gumb koji otvara navigaciju u Kartama
- Vrsta usluge (čišćenje stubišta, garaža, nakon izgradnje, pranje prozora, generalno čišćenje, održavanje ureda, strojno pranje podova)
- Vrijednost posla i je li ponuda poslana, prihvaćena ili već naplaćena
- Tko od ekipe ide na taj posao
- Bilješke s terena i mogućnost da doda fotografiju
- Povijest kontakta — kad je zadnji put zvao i što je dogovoreno

## Povezivanje s telefonom

Ovo je drugi ključni zahtjev. Aplikacija se mora stopiti s iPhoneom, a ne biti otok za sebe:

- **Podsjetnici** stižu kao push obavijesti u pravo vrijeme, i vide se na zaključanom zaslonu
- **Kalendar** — poslovi se upisuju u iOS kalendar, pa ih vidi i bez otvaranja aplikacije
- **Kontakti** — klijenti se povezuju s imenikom telefona, pa zna tko zove kad mu zvoni
- **Widget na početnom zaslonu** sa sljedećim poslom i vrijednošću
- **Live Activity** dok je posao u tijeku
- **Face ID** za ulaz u aplikaciju

Prikaži u dizajnu i kako izgleda obavijest na zaključanom zaslonu te widget u dvije veličine.

## Ostali zasloni

- **Tjedan** — pregled poslova po danima, sa zbrojem vrijednosti po danu i tjednu
- **Klijenti** — popis s poviješću poslova i ukupnim prometom po klijentu
- **Ekipa** — tko je gdje danas
- **Novi posao** — unos u najviše tri koraka, jer se unosi iz auta

## Izgled

Preuzmi vizualni jezik s web stranice proclean.hr, da je sve iz jedne kuće:

- **Plava** `#3B82F6` kao jedina naglašena boja
- **Pozadina** bijela i topla `#FAFAF7`, tekst `#0A0A0A`, sporedni tekst `#6B7280`
- Blago zaobljeni rubovi, oko 16–20 px, meke i niske sjene
- Čisto, prozračno, bez ukrasa — ali **ne hladno i ne korporativno**
- Naglašeni brojevi (vrijednost posla, zbroj dana) smiju biti krupni, to je ono po čemu se aplikacija čita na brzinu
- Tamna tema obavezno, jer se radi i navečer u garažama

Poštuj iOS konvencije: razmak od ruba zaslona, sigurna područja, potez unatrag, donja navigacija nadohvat palca. **Nemoj raditi Android izgled na iPhoneu.**

Pokaži zaslone u svijetloj i tamnoj temi, na veličini iPhonea 15 Pro.

## Čega se kloni

- Nadzorne ploče s grafovima na početnom zaslonu — to nitko ne gleda na terenu
- Sitnog teksta i tankih linija koje nestanu na suncu
- Više od četiri stavke u donjoj navigaciji
- Dugih obrazaca
- Praznih stanja bez uputa što dalje

## Napomena o prijavi

Sadašnji portal za radnike čuva jednu lozinku zapisanu u kodu, zajedničku za sve. U aplikaciji predvidi **pravu prijavu — svaki radnik svoj račun, plus Face ID**. Vlasnik i radnik ne vide isto: radnik vidi svoje poslove i adrese, ali **ne vidi vrijednosti poslova ni promet po klijentu**.
