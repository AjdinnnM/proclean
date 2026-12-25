/**
 * Tipovi podova koje srecemo u garazama.
 *
 * Ovo NISU reference s imenima klijenata — to su objasnjenja kako se koji pod
 * cisti. Sve tvrdnje su opcenite i tocne za tu vrstu poda; nigdje se ne navode
 * konkretni objekti, kvadrature ni datumi koje nismo provjerili.
 */

export type PodTip = {
  slug: string;
  naziv: string;
  kratko: string;
  /** Rijec-dvije na kartici, ispod naziva. */
  oznaka: string;
  slika: string;
  slikaAlt: string;
  /** Uvodni odlomci na podstranici. */
  uvod: string[];
  /** Na sto se konkretno nailazi. */
  problemi: { naslov: string; opis: string }[];
  /** Kako mi to radimo. */
  postupak: string[];
  /** Iskrena ocekivanja — sto se moze, a sto ne. */
  posteno: string;
};

export const PODOVI: PodTip[] = [
  {
    slug: "epoksi-pod",
    naziv: "Epoksi pod",
    oznaka: "Premazani pod",
    kratko: "Zatvorena, sjajna površina. Prljavština ostaje na vrhu — ali tragovi guma se zalijepe.",
    slika: "/images/photos/garaza/strojno-pranje-epoksi-poda-garaze-zagreb-poslije.jpg",
    slikaAlt: "Epoksi pod u podzemnoj garaži nakon strojnog pranja — Pro Clean Zagreb",
    uvod: [
      "Epoksi je smolasti premaz koji zatvara beton i pravi jednu neprekinutu površinu bez fuga. Najčešće ga nalazimo u novijim podzemnim garažama, servisima i halama — tamo gdje se tražila površina koja se lako pere i ne praši.",
      "Dobra vijest kod epoksija: prljavština nema gdje propasti, pa ostaje na vrhu. Loša: guma se na njega lijepi jače nego na goli beton, pa crni tragovi od kotača znaju ostati i nakon što pod izgleda opran.",
    ],
    problemi: [
      { naslov: "Crni tragovi guma", opis: "Najčešći razlog zbog kojeg epoksi izgleda prljavo. Nastaju trenjem na skretanjima i kod rampi. Ne skidaju se samo vodom — treba im vrijeme djelovanja i mehanički rad." },
      { naslov: "Ulje i tekućine iz vozila", opis: "Na epoksiju ostaju na površini, što je prednost — ako se očiste na vrijeme. Starije mrlje znaju ostaviti blagu sjenu u premazu." },
      { naslov: "Siva koprena", opis: "Tanak sloj prašine i ispušnih čestica koji se slegne po cijeloj površini i ubije sjaj. Primijeti se tek kad se jedan dio opere." },
    ],
    postupak: [
      "Prvo metenje i usisavanje — pijesak pod padom stroja radi kao brusni papir.",
      "Blago lužnato ili neutralno sredstvo, ostavljeno da djeluje na tragovima guma.",
      "Strojno ribanje mekšim padom. Agresivna abrazija skida prljavštinu, ali s njom i sjaj premaza.",
      "Pokupljanje vode strojem i završno brisanje rubova i kutova do kojih stroj ne dođe.",
    ],
    posteno:
      "Epoksi se čisti zahvalno, ali nije neuništiv. Jaka otapala i prejako lužnata sredstva ga s vremenom mute i čine mliječnim. Radije idemo blaže i prođemo dvaput nego jednom prejako — jedno je prljav pod, drugo je oštećen premaz.",
  },
  {
    slug: "glatki-beton",
    naziv: "Glatki beton",
    oznaka: "Zaglađeni beton",
    kratko: "Tvrda, zatvorena površina bez premaza. Izgleda čisto, a drži sivu koprenu.",
    slika: "/images/photos/garaza/strojno-pranje-poda-garaze.jpg",
    slikaAlt: "Strojno pranje glatkog betonskog poda u garaži — Pro Clean Zagreb",
    uvod: [
      "Glatki ili zaglađeni beton dobiva se strojnom obradom svježeg betona — bez premaza, ali s površinom dovoljno zatvorenom da se ne praši kao obični estrih. To je najčešći pod u zagrebačkim podzemnim garažama.",
      "Ovaj pod rijetko izgleda dramatično prljav. Problem je drugačiji: sivi film koji se slegne ravnomjerno po cijeloj površini, pa se razlika vidi tek kad jedan dio operete, a drugi ostavite.",
    ],
    problemi: [
      { naslov: "Ravnomjerna siva koprena", opis: "Prašina od kočnica, guma i ispuha. Jer je posvuda jednaka, oko je ne registrira kao prljavštinu nego kao boju poda." },
      { naslov: "Tragovi na prilazima i rampama", opis: "Tamo gdje kotači najviše trljaju, film je deblji i tamniji." },
      { naslov: "Mrlje ulja", opis: "Ne upijaju se tako duboko kao u neobrađeni beton, ali ostaju ako stoje mjesecima." },
    ],
    postupak: [
      "Temeljito metenje — na ovom podu sitni šljunak je glavni neprijatelj i stroja i poda.",
      "Sredstvo koje otapa masnoću, ostavljeno da djeluje prije nego stroj krene.",
      "Strojno ribanje srednjim padom. Ovdje mehanički rad skida više nego kemija.",
      "Izvlačenje prljave vode i prolazak po rubovima, stupovima i uz zidove.",
    ],
    posteno:
      "Na glatkom betonu se razlika vidi najjače od svih podova — baš zato što prije pranja nije izgledao prljavo. Ako imate veliku garažu, preporučujemo da prvi put operemo jedan dio pa pogledate razliku prije nego se odlučite za cijelu površinu.",
  },
  {
    slug: "neobradeni-beton",
    naziv: "Neobrađeni beton",
    oznaka: "Porozan pod",
    kratko: "Upija sve — ulje, vodu, prašinu. Najzahvalniji za rad, ali s granicama.",
    slika: "/images/photos/garaza/ciscenje-garaze-zagreb-nakon-ribanja.jpg",
    slikaAlt: "Neobrađeni betonski pod garaže nakon strojnog ribanja — Pro Clean Zagreb",
    uvod: [
      "Stariji beton bez obrade i bez premaza je porozan — ima otvorene pore koje upijaju sve što na njih padne. Takve podove nalazimo u starijim zgradama, pojedinačnim garažama i skladištima.",
      "Ovdje se razlika prije i poslije vidi najdramatičnije. Ali treba biti iskren: ono što je u beton upijalo godinama ne izlazi u jednom dolasku.",
    ],
    problemi: [
      { naslov: "Upijene mrlje ulja", opis: "Ulje je ušlo u pore i ne sjedi na površini. Degresant ga izvlači, ali stara mrlja se najčešće posvijetli, ne nestane." },
      { naslov: "Stalno prašenje", opis: "Porozan beton se troši i pušta prašinu koja se slegne po autima. Pranjem se skida sloj koji je već otpustio." },
      { naslov: "Naslage uz rubove", opis: "Tamo gdje nitko ne gazi i gdje stroj teško dolazi, zna se nakupiti tvrda kora." },
    ],
    postupak: [
      "Metenje i usisavanje grube prljavštine i šljunka.",
      "Degresant nanesen na masne zone i ostavljen da prodre u pore — ovdje je vrijeme djelovanja važnije nego na drugim podovima.",
      "Strojno ribanje tvrđom četkom, po potrebi u dva prolaza preko najgorih zona.",
      "Izvlačenje vode i ručni rad po rubovima i uz stupove.",
    ],
    posteno:
      "Na ovom podu obećavamo pošteno: prašina, naslage i svježe mrlje odlaze. Ulje koje je u betonu godinama će se posvijetliti i prestati biti ljepljivo, ali sjena može ostati. Tko vam obeća da će stari beton izgledati kao nov, ili ga nije vidio, ili vam ne govori istinu.",
  },
  {
    slug: "keramika-i-ploce",
    naziv: "Keramika i ploče",
    oznaka: "Ulazi i hodnici",
    kratko: "Sama pločica se opere lako. Posao je u fugama.",
    slika: "/images/photos/garaza/ciscenje-keramickih-ploca-u-garazi-zagreb-poslije.jpg",
    slikaAlt: "Očišćene pločice i fuge u ulazu garaže — Pro Clean Zagreb",
    uvod: [
      "Keramičke i granitne ploče rijetko pokrivaju cijelu garažu — najčešće su na ulazima, u prostoru oko lifta i u hodnicima koji vode do stanova. To su mjesta koja stanari zapravo gledaju svaki dan.",
      "Površina pločice se opere bez muke. Cijeli posao je u fugama: one su niže od pločice, upijaju i tamo se skuplja sve što se s pločice spere.",
    ],
    problemi: [
      { naslov: "Potamnjele fuge", opis: "Fuga je poroznija od pločice i upija. Pod stroja prelazi preko nje, ali ne ulazi dovoljno duboko." },
      { naslov: "Sivi film od krpe", opis: "Redovito pranje mopom razmazuje prljavu vodu i ostavlja mutan sloj koji se nakuplja." },
      { naslov: "Sol i posipni materijal zimi", opis: "Nanosi se s cipela i guma, suši se u bijele mrlje i nagriza fuge." },
    ],
    postupak: [
      "Sredstvo prilagođeno keramici, ostavljeno da djeluje na fugama.",
      "Strojno pranje po površini, pa usmjereni rad po fugama tamo gdje stroj nije dovoljan.",
      "Izvlačenje prljave vode — ključno, jer upravo ostavljena voda radi sivi film.",
      "Rubovi, pragovi i prostor oko lifta ručno.",
    ],
    posteno:
      "Fuge se mogu vratiti puno svjetlije, ali ne nužno u originalnu boju — ovisi koliko su stare i je li fuga ikad bila impregnirana. Pokažemo razliku na jednom metru prije nego krenemo dalje.",
  },
];

export function nadiPod(slug: string): PodTip | undefined {
  return PODOVI.find((p) => p.slug === slug);
}
