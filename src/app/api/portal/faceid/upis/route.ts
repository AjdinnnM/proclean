import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  generateRegistrationOptions,
  verifyRegistrationResponse,
} from "@simplewebauthn/server";
import type { RegistrationResponseJSON } from "@simplewebauthn/server";
import { bazaNaPosluzitelju } from "@/lib/supabase/posluzitelj";
import {
  KOLACIC_UPIS,
  NAZIV,
  bazaSluzbeno,
  domena,
  izvor,
  nedostajuPostavke,
} from "@/lib/portal/faceid";

/**
 * Upis Face IDa na vec prijavljen racun.
 *
 * Trazi postojecu prijavu namjerno: bez nje bi svatko mogao objesiti
 * svoj otisak na tudi racun. Lozinka ostaje i poslije — passkey je
 * drugi put do istog racuna, ne zamjena, jer izgubljen telefon inace
 * znaci izgubljen pristup.
 */

export async function GET(zahtjev: Request) {
  const baza = await bazaNaPosluzitelju();
  const {
    data: { user },
  } = await baza.auth.getUser();
  if (!user) {
    return NextResponse.json({ greska: "Nisi prijavljen." }, { status: 401 });
  }

  // Sto je vec upisano, da se isti uredaj ne upise dvaput.
  const { data: vec } = await baza
    .from("vjerodajnice")
    .select("id, prijenosi")
    .eq("profil_id", user.id);

  const postavke = await generateRegistrationOptions({
    rpName: NAZIV,
    rpID: domena(zahtjev),
    userID: new TextEncoder().encode(user.id),
    userName: user.email ?? "Pro Clean",
    userDisplayName: user.email ?? "Pro Clean",
    // Bez potvrde o uredaju: nije nam vazno koji je telefon, nego da je
    // isti onaj koji se upisao.
    attestationType: "none",
    excludeCredentials: (vec ?? []).map((v) => ({
      id: v.id,
      transports: v.prijenosi ?? undefined,
    })),
    authenticatorSelection: {
      // Kljuc ostaje na uredaju, ne na USB sticku.
      authenticatorAttachment: "platform",
      // Mora biti pronalaziv, da se kod prijave ne mora upisati e-mail.
      residentKey: "required",
      // Trazi lice, prst ili kod uredaja — bez toga passkey ne stiti.
      userVerification: "required",
    },
  });

  const kolacici = await cookies();
  kolacici.set(KOLACIC_UPIS, postavke.challenge, {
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

  const baza = await bazaNaPosluzitelju();
  const {
    data: { user },
  } = await baza.auth.getUser();
  if (!user) {
    return NextResponse.json({ greska: "Nisi prijavljen." }, { status: 401 });
  }

  const kolacici = await cookies();
  const izazov = kolacici.get(KOLACIC_UPIS)?.value;
  if (!izazov) {
    return NextResponse.json(
      { greska: "Isteklo je. Pokušaj ponovno." },
      { status: 400 },
    );
  }

  let odgovor: RegistrationResponseJSON;
  try {
    odgovor = (await zahtjev.json()) as RegistrationResponseJSON;
  } catch {
    return NextResponse.json({ greska: "Neispravan zahtjev." }, { status: 400 });
  }

  let provjera;
  try {
    provjera = await verifyRegistrationResponse({
      response: odgovor,
      expectedChallenge: izazov,
      expectedOrigin: izvor(zahtjev),
      expectedRPID: domena(zahtjev),
      requireUserVerification: true,
    });
  } catch {
    return NextResponse.json(
      { greska: "Provjera nije prošla." },
      { status: 400 },
    );
  }

  kolacici.delete(KOLACIC_UPIS);

  if (!provjera.verified || !provjera.registrationInfo) {
    return NextResponse.json(
      { greska: "Provjera nije prošla." },
      { status: 400 },
    );
  }

  const { credential } = provjera.registrationInfo;

  /*
   * Upis ide sluzbenim kljucem jer tablica namjerno nema insert
   * pravilo: red smije nastati samo ovdje, nakon sto je potpis
   * provjeren, a ne izravnim pozivom iz preglednika.
   */
  const { error } = await bazaSluzbeno()
    .from("vjerodajnice")
    .insert({
      id: credential.id,
      profil_id: user.id,
      javni_kljuc: `\\x${Buffer.from(credential.publicKey).toString("hex")}`,
      brojac: credential.counter,
      prijenosi: credential.transports ?? null,
      naziv: "Ovaj uređaj",
    });

  if (error) {
    return NextResponse.json(
      { greska: "Spremanje nije uspjelo." },
      { status: 500 },
    );
  }

  return NextResponse.json({ poruka: "Face ID je uključen." });
}
