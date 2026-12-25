# Veza s bazom

Dvije datoteke, jer Next.js crta zaslone na dva mjesta.

- `klijent.ts` — iz preglednika, za zaslone koji se mijenjaju dok ih
  gledaš (pretraga, kvačice, filteri)
- `posluzitelj.ts` — na poslužitelju, za ono što je već gotovo kad
  stranica stigne na telefon

Oba koriste javni `anon` ključ i oba poštuju pravila pristupa iz
`supabase/schema.sql`. **Nijedan ne dira `SUPABASE_SERVICE_ROLE_KEY`** —
taj zaobilazi sva pravila, pa ide samo tamo gdje mu je mjesto: u
poslove koji se vrte bez prijavljenog korisnika, kao slanje podsjetnika.

Dok ključevi nisu upisani u `.env.local`, pozivi ovdje pucaju. To je
namjerno — bolje odmah nego tiho prazan popis.
