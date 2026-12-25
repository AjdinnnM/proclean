-- ═══════════════════════════════════════════════════════════════════════
-- Pro Clean — baza za portal
--
-- Zalijepi cijeli ovaj file u Supabase → SQL Editor → Run.
-- Moze se pokrenuti vise puta; sve je pisano tako da ne pukne ako vec
-- postoji.
--
-- NAJVAZNIJA ODLUKA OVDJE: novac stoji u zasebnoj tablici.
--
-- Iz dizajna: radnik vidi svoje poslove i adrese, ali ne vidi iznose ni
-- promet. To se moglo rijesiti tako da se u aplikaciji sakrije stupac s
-- cijenom — ali tada je dovoljno da jednom zaboravim sakriti, i iznos
-- procuri. Zato vrijednosti poslova uopce ne stoje u tablici "poslovi",
-- nego u "posao_financije", do koje radnik nema pristup na razini same
-- baze. Trazio ili ne trazio, baza mu te brojke ne da.
-- ═══════════════════════════════════════════════════════════════════════


-- ─── Tko je tko ────────────────────────────────────────────────────────

create table if not exists profili (
  id         uuid primary key references auth.users on delete cascade,
  ime        text not null,
  uloga      text not null default 'radnik' check (uloga in ('vlasnik', 'radnik')),
  telefon    text,
  created_at timestamptz not null default now()
);

-- Koristi se u svim pravilima nize. security definer znaci da funkcija
-- smije procitati tablicu profili i kad korisnik sam ne smije.
create or replace function je_vlasnik()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from profili
    where id = auth.uid() and uloga = 'vlasnik'
  );
$$;


-- ─── Klijenti ──────────────────────────────────────────────────────────

create table if not exists klijenti (
  id         uuid primary key default gen_random_uuid(),
  naziv      text not null,
  osoba      text,
  telefon    text,
  email      text,
  adresa     text,
  biljeska   text,
  created_at timestamptz not null default now()
);


-- ─── Poslovi ───────────────────────────────────────────────────────────

create table if not exists poslovi (
  id            uuid primary key default gen_random_uuid(),
  klijent_id    uuid references klijenti on delete set null,
  usluga        text not null,
  adresa        text,
  opseg         text,
  termin        timestamptz,
  trajanje_min  integer,
  stanje        text not null default 'planiran'
                check (stanje in ('planiran', 'u_tijeku', 'gotov', 'otkazan')),
  biljeske      text,
  created_at    timestamptz not null default now()
);

create index if not exists poslovi_termin_idx on poslovi (termin);

-- Tko ide na koji posao.
create table if not exists posao_radnici (
  posao_id  uuid references poslovi on delete cascade,
  profil_id uuid references profili on delete cascade,
  primary key (posao_id, profil_id)
);

-- Zadaci, materijal i troskovi — "Za ovaj posao" na zaslonu.
-- Cijena je ovdje jer je radnik treba vidjeti kad ide nesto kupiti.
create table if not exists stavke (
  id          uuid primary key default gen_random_uuid(),
  posao_id    uuid not null references poslovi on delete cascade,
  naziv       text not null,
  vrsta       text not null default 'zadatak'
              check (vrsta in ('zadatak', 'materijal', 'trosak', 'oprema')),
  cijena_cents integer,
  gotovo      boolean not null default false,
  redoslijed  integer not null default 0
);


-- ─── Novac (samo vlasnik) ──────────────────────────────────────────────

create table if not exists posao_financije (
  posao_id        uuid primary key references poslovi on delete cascade,
  vrijednost_cents integer not null default 0,
  troskovi_cents   integer not null default 0,
  ponuda_stanje    text check (ponuda_stanje in ('poslana', 'prihvacena', 'naplacena')),
  ponuda_broj      text,
  ponuda_datum     date
);


-- ─── Podsjetnici ───────────────────────────────────────────────────────

create table if not exists podsjetnici (
  id         uuid primary key default gen_random_uuid(),
  klijent_id uuid references klijenti on delete cascade,
  posao_id   uuid references poslovi on delete cascade,
  radnja     text not null default 'nazvati'
             check (radnja in ('nazvati', 'cuti', 'vidjeti')),
  vrsta      text,
  tekst      text,
  kada       timestamptz not null,
  gotovo     boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists podsjetnici_kada_idx on podsjetnici (kada) where not gotovo;


-- ─── Ponude, pisma, ideje, povijest (sve samo vlasnik) ─────────────────

create table if not exists ponude (
  id          uuid primary key default gen_random_uuid(),
  broj        text unique,
  klijent_id  uuid references klijenti on delete set null,
  posao_id    uuid references poslovi on delete set null,
  vrsta       text check (vrsta in ('garaza', 'stubiste', 'ostalo')),
  iznos_cents integer,
  datum       date not null default current_date,
  pdf_url     text,
  sadrzaj     jsonb,
  created_at  timestamptz not null default now()
);

create table if not exists pisma (
  id          uuid primary key default gen_random_uuid(),
  klijent_id  uuid references klijenti on delete cascade,
  status      text not null default 'ceka' check (status in ('ceka', 'nazvati', 'javljeno')),
  poslano     date,
  biljeska    text
);

create table if not exists ideje (
  id         uuid primary key default gen_random_uuid(),
  naslov     text not null,
  opis       text,
  oznaka     text check (oznaka in ('posao', 'app', 'marketing')),
  created_at timestamptz not null default now()
);

create table if not exists kontakt_zapisi (
  id         uuid primary key default gen_random_uuid(),
  klijent_id uuid references klijenti on delete cascade,
  posao_id   uuid references poslovi on delete cascade,
  vrsta      text not null default 'poruka' check (vrsta in ('poziv', 'poruka', 'ai')),
  tekst      text not null,
  datum      timestamptz not null default now()
);


-- ═══════════════════════════════════════════════════════════════════════
-- Pravila pristupa
-- ═══════════════════════════════════════════════════════════════════════

alter table profili          enable row level security;
alter table klijenti         enable row level security;
alter table poslovi          enable row level security;
alter table posao_radnici    enable row level security;
alter table stavke           enable row level security;
alter table posao_financije  enable row level security;
alter table podsjetnici      enable row level security;
alter table ponude           enable row level security;
alter table pisma            enable row level security;
alter table ideje            enable row level security;
alter table kontakt_zapisi   enable row level security;

-- Vlasnik smije sve, u svakoj tablici.
do $$
declare t text;
begin
  foreach t in array array[
    'profili', 'klijenti', 'poslovi', 'posao_radnici', 'stavke',
    'posao_financije', 'podsjetnici', 'ponude', 'pisma', 'ideje',
    'kontakt_zapisi'
  ] loop
    execute format(
      'drop policy if exists vlasnik_sve on %I;
       create policy vlasnik_sve on %I for all
         using (je_vlasnik()) with check (je_vlasnik());', t, t);
  end loop;
end $$;

-- Svatko vidi svoj profil.
drop policy if exists svoj_profil on profili;
create policy svoj_profil on profili
  for select using (id = auth.uid());

-- Radnik vidi poslove na koje je rasporeden.
drop policy if exists radnik_svoji_poslovi on poslovi;
create policy radnik_svoji_poslovi on poslovi
  for select using (
    exists (
      select 1 from posao_radnici
      where posao_id = poslovi.id and profil_id = auth.uid()
    )
  );

-- I smije upisati biljeske na njih.
drop policy if exists radnik_mijenja_svoje on poslovi;
create policy radnik_mijenja_svoje on poslovi
  for update using (
    exists (
      select 1 from posao_radnici
      where posao_id = poslovi.id and profil_id = auth.uid()
    )
  );

-- Vidi svoj raspored.
drop policy if exists radnik_svoj_raspored on posao_radnici;
create policy radnik_svoj_raspored on posao_radnici
  for select using (profil_id = auth.uid());

-- Vidi klijenta ciji posao radi — treba mu ime i broj da se javi.
drop policy if exists radnik_klijent_posla on klijenti;
create policy radnik_klijent_posla on klijenti
  for select using (
    exists (
      select 1 from poslovi p
      join posao_radnici pr on pr.posao_id = p.id
      where p.klijent_id = klijenti.id and pr.profil_id = auth.uid()
    )
  );

-- Vidi i kvaci zadatke na svom poslu.
drop policy if exists radnik_stavke on stavke;
create policy radnik_stavke on stavke
  for select using (
    exists (
      select 1 from posao_radnici
      where posao_id = stavke.posao_id and profil_id = auth.uid()
    )
  );

drop policy if exists radnik_kvaci_stavke on stavke;
create policy radnik_kvaci_stavke on stavke
  for update using (
    exists (
      select 1 from posao_radnici
      where posao_id = stavke.posao_id and profil_id = auth.uid()
    )
  );

-- posao_financije, ponude, pisma, ideje i kontakt_zapisi namjerno nemaju
-- nijedno pravilo za radnika. Bez pravila nema pristupa — to je i
-- smisao: iznosi i promet ostaju vlasniku.


-- ═══════════════════════════════════════════════════════════════════════
-- Pristup kroz API
--
-- Pri stvaranju projekta "Grant API access to new tables automatically"
-- je namjerno iskljucen, da tablica ne postane dostupna cim nastane.
-- Zato se dozvola dodjeljuje ovdje, rucno.
--
-- Bez ovoga RLS pravila gore ne znace nista: Postgres odbije upit jos
-- prije nego dode do njih, s "permission denied for table". Prvo mora
-- postojati dozvola da rola smije pokusati, pa tek onda RLS odlucuje
-- koje ce retke dobiti.
--
-- Dobiva je samo "authenticated" — prijavljeni korisnik. "anon", dakle
-- bilo tko tko dode s javnim kljucem bez prijave, namjerno ne dobiva
-- nista. Portal nema stranicu za neprijavljene.
-- ═══════════════════════════════════════════════════════════════════════

grant usage on schema public to authenticated;

grant select, insert, update, delete
  on all tables in schema public
  to authenticated;

-- Da i tablica koju dodamo sutra odmah radi, bez da se ovo zaboravi.
alter default privileges in schema public
  grant select, insert, update, delete on tables to authenticated;

-- "service_role" je rola tajnog kljuca, kojim se radi s posluzitelja.
-- Ona zaobilazi RLS, ali dozvolu na tablicu svejedno treba — zaobilazenje
-- pravila ne znaci i pravo pristupa. Bez ovoga ni posluzitelj ne moze
-- nista, pa ni upisati posao koji je AI razumio.
grant usage on schema public to service_role;

grant all on all tables in schema public to service_role;

alter default privileges in schema public
  grant all on tables to service_role;


-- ═══════════════════════════════════════════════════════════════════════
-- Profil za svaki novi racun
--
-- Supabase racune drzi u auth.users, a nasa tablica profili dodaje ime
-- i ulogu. Bez ovoga bi se profil morao raditi rucno pri svakom novom
-- radniku, i prvi put kad se zaboravi, covjek bi se uspjesno prijavio
-- a aplikacija ne bi znala tko je ni sto smije.
--
-- Uloga je uvijek 'radnik'. Vlasnika se postavlja namjerno, rukom.
-- ═══════════════════════════════════════════════════════════════════════

create or replace function novi_profil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into profili (id, ime)
  values (
    new.id,
    -- Ako ime nije poslano, uzmi dio maila prije @ da nesto pise.
    coalesce(
      nullif(new.raw_user_meta_data->>'ime', ''),
      split_part(new.email, '@', 1)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists na_novog_korisnika on auth.users;

create trigger na_novog_korisnika
  after insert on auth.users
  for each row execute function novi_profil();

-- ---------------------------------------------------------------------
-- Face ID / Touch ID
--
-- Passkey je par kljuceva. Privatni ostaje u Secure Enclaveu telefona i
-- otkljucava ga samo lice ili prst; ovdje stoji samo javni, kojim se
-- provjerava potpis. Zato ovdje nema niceg tajnog: javni kljuc nikome
-- ne pomaze bez uredaja koji drzi privatni.
--
-- Lozinka ostaje i dalje. Passkey je drugi put do istog racuna, za
-- telefon na kojem se duga lozinka ne da tipkati — a ne zamjena, jer
-- izgubljen telefon inace znaci izgubljen pristup.
-- ---------------------------------------------------------------------

create table if not exists vjerodajnice (
  id          text primary key,
  profil_id   uuid not null references profili on delete cascade,
  javni_kljuc bytea not null,
  -- Brojac potpisa. Ako padne ili stane, isti kljuc koristi netko drugi.
  brojac      bigint not null default 0,
  prijenosi   text[],
  naziv       text,
  created_at  timestamptz not null default now(),
  zadnja      timestamptz
);

create index if not exists vjerodajnice_profil on vjerodajnice (profil_id);

alter table vjerodajnice enable row level security;

-- Svatko vidi i brise samo svoje. Upis ide preko posluzitelja, nakon
-- sto je potpis provjeren, pa ovdje nema insert pravila.
create policy "svoje vjerodajnice" on vjerodajnice
  for select using (profil_id = auth.uid());

create policy "brisanje svojih vjerodajnica" on vjerodajnice
  for delete using (profil_id = auth.uid());
