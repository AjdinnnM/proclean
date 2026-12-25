-- ═══════════════════════════════════════════════════════════════════════
-- Pocetni klijenti
--
-- Imena iz dizajna, jer su to stvarni klijenti Pro Cleana.
--
-- NAMJERNO NIJE UPISANO:
--
--   telefon — u izmisljenim podacima svih sedam ima isti broj. To je
--             popuna. Krivi broj uz pravo ime je gori od praznog: covjek
--             nazove i javi se netko treci.
--
--   promet  — iznosi uz imena su izmisljeni za potrebe dizajna. Novac
--             ide u posao_financije i tamo ulazi kad posao stvarno
--             postoji, a ne da bi zaslon izgledao puno.
--
-- Moze se pokrenuti vise puta; postojeceg klijenta preskace po nazivu.
-- ═══════════════════════════════════════════════════════════════════════

insert into klijenti (naziv, osoba, adresa, biljeska)
select v.naziv, v.osoba, v.adresa, v.biljeska
from (values
  ('Armus d.o.o.',          null,         'Kovinska 25B',  'Ponuda 188'),
  ('Jolly AUTOline d.o.o.', null,         'Slavonska',     'Salon · ponuda 189'),
  ('Ventus Vires d.o.o.',   'Mato Matić', 'Trnje',         'Garaža'),
  ('Ana Blanquart',         null,          null,           'Stan nakon renovacije'),
  ('Snježana Gregorić',     null,          null,           'Stan i ljetna kuhinja'),
  ('Petra',                 null,          null,           'Stan u centru, 110 m²'),
  ('Črnomerec 21',          null,          null,           'Stambena zgrada · garaža')
) as v(naziv, osoba, adresa, biljeska)
where not exists (
  select 1 from klijenti k where k.naziv = v.naziv
);
