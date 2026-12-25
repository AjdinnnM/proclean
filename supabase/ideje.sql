-- Ideje iz dizajna, prebacene u bazu.
--
-- Nisu izmisljene: stajale su upisane u samom zaslonu, pa bi se spajanjem
-- na bazu izgubile. Sad stoje kao redovi koje se da urediti i dopuniti.
--
-- Skripta se smije pokrenuti vise puta — naslov je kljuc po kojem se
-- provjerava postoji li ideja vec.

insert into ideje (naslov, opis, oznaka)
select v.naslov, v.opis, v.oznaka
from (values
  ('Widget za zgrade',
   'Koje zgrade su danas na redu za održavanje, bez otvaranja aplikacije.',
   'app'),
  ('Referenca uz ponude',
   'Jednostranični PDF sa sličnim projektom, šalje se uz ponudu za zgrade.',
   'marketing'),
  ('Drugi krug pisama za skladišta',
   'Nazvati one koji se nisu javili na pismo.',
   'marketing'),
  ('Logaritam u RC Zone Samobor',
   'Dodati na listu skladišta kao S24 i poslati pismo.',
   'posao')
) as v(naslov, opis, oznaka)
where not exists (select 1 from ideje i where i.naslov = v.naslov);
