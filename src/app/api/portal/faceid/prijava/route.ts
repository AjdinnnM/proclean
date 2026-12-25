import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  generateAuthenticationOptions,
  verifyAuthenticationResponse,
} from "@simplewebauthn/server";
import type { AuthenticationResponseJSON } from "@simplewebauthn/server";
import {
  KOLACIC_PRIJAVA,
  bazaSluzbeno,
  domena,
  izvor,
  nedostajuPostavke,
} from "@/lib/portal/faceid";

/**
 * Prijava licem ili prstom.
 *
 * Ne trazi e-mail. Kljuc je pronalaziv (residentKey), pa telefon sam
 * kaze cijem racunu pripada — zato se na zaslonu samo stisne gumb.
 *
 * Nakon provjere potpisa posluzitelj izdaje sesiju preko jednokratnog
 * tokena. Lozinka se nigdje ne dira i ne postoji nacin da se iz ovoga
 * sazna.
 */

export async function GET(zahtjev: Request) {
  const postavke = await generateAuthenticationOptions({
    rpID: domena(zahtjev),
    // Prazno: telefon sam ponudi kljuceve koje ima za ovu domenu.
    allowCredentials: [],
    userVerification: "required",
  });

  const kolacici = await cookies();
  kolacici.set(KOLACIC_PRIJAVA, postavke.challenge, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 300,
  });

  return NextResponse.json(postavke);
}

export async function POST(zahtjev: Request) {
  if (nedostajuPostavke()) {
    return NextResponse.json(
      { greska: "Nedostaje postavka na posluzitelju." },
      { status: 503 },
    );
  }

  const kolacici = await cookies();
  const izazov = kolacici.get(KOLACIC_PRIJAVA)?.value;
  if (!izazov) {
    return NextResponse.json(
      { greska: "Isteklo je. Pokušaj ponovno." },
      { status: 400 },
    );
  }

  let odgovor: AuthenticationResponseJSON;
  try {
    odgovor = (await zahtjev.json()) as AuthenticationResponseJSON;
  } catch {
    return NextResponse.json({ greska: "Neispravan zahtjev." }, { status: 400 });
  }

  const baza = bazaSluzbeno();

  const { data: red } = await baza
    .from("vjerodajnice")
    .select("id, profil_id, javni_kljuc, brojac, prijenosi")
    .eq("id", odgovor.id)
    .maybeSingle();

  if (!red) {
    // Namjerno ista poruka kao kod neuspjele provjere: tko pogada, ne
    // treba doznati postoji li kljuc.
    return NextResponse.json(
      { greska: "Prijava nije prošla." },
      { status: 401 },
    );
  }

  // Postgres vraca bytea kao "\x…"; natrag u bajtove.
  const javni = Uint8Array.from(
    Buffer.from(String(red.javni_kljuc).replace(/^\\x/, ""), "hex"),
  );

  let provjera;
  try {
    provjera = await verifyAuthenticationResponse({
      response: odgovor,
      expectedChallenge: izazov,
      expectedOrigin: izvor(zahtjev),
      expectedRPID: domena(zahtjev),
      credential: {
        id: red.id,
        publicKey: javni,
        counter: Number(red.brojac),
        transports: red.prijenosi ?? undefined,
      },
      requireUserVerification: true,
    });
  } catch {
    return NextResponse.json(
      { greska: "Prijava nije prošla." },
      { status: 401 },
    );
  }

  kolacici.delete(KOLACIC_PRIJAVA);

  if (!provjera.verified) {
    return NextResponse.json(
      { greska: "Prijava nije prošla." },
      { status: 401 },
    );
  }

  /*
   * Brojac raste sa svakim potpisom. Ako stane ili padne, isti kljuc
   * potpisuje jos negdje — sto znaci da je kopiran. Passkeyevi koji se
   * sinkroniziraju kroz iCloud redovito salju nulu, pa se nula ne
   * racuna kao sumnja; svaka druga stagnacija da.
   */
  const novi = provjera.authenticationInfo.newCounter;
  if (novi !== 0 && novi <= Number(red.brojac)) {
    return NextResponse.json(
      { greska: "Prijava nije prošla." },
      { status: 401 },
    );
  }

  await baza
    .from("vjerodajnice")
    .update({ brojac: novi, zadnja: new Date().toISOString() })
    .eq("id", red.id);

  // Kome kljuc pripada — e-mail treba za izdavanje sesije.
  const { data: racun } = await baza.auth.admin.getUserById(red.profil_id);
  if (!racun.user?.email) {
    return NextResponse.json(
      { greska: "Račun više ne postoji." },
      { status: 401 },
    );
  }

  /*
   * Jednokratni token umjesto lozinke. Supabase nema ugradenu podrsku
   * za passkey, pa je ovo jedini nacin da se iz provjerenog potpisa
   * dobije prava sesija. Token vrijedi jednom i kratko.
   */
  const { data: veza, error } = await baza.auth.admin.generateLink({
    type: "magiclink",
    email: racun.user.email,
  });

  if (error || !veza.properties?.hashed_token) {
    return NextResponse.json(
      { greska: "Prijava nije uspjela." },
      { status: 500 },
    );
  }

  return NextResponse.json({ token: veza.properties.hashed_token });
}
