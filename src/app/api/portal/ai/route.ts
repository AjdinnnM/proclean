import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { bazaNaPosluzitelju } from "@/lib/supabase/posluzitelj";
import { razumij } from "@/lib/ai/razumij";

/**
 * Cita recenicu i vraca sto je razumio. NE SPREMA NISTA.
 *
 * Spremanje je zaseban korak, iza covjekove potvrde: hrvatska imena i
 * brojke se u diktiranju redovito promase, a kriv dan u terminu ili
 * kriva cijena u ponudi su skupi.
 */

export async function POST(request: Request) {
  /*
   * Prvo prijava. Bez ovoga bi svatko tko zna adresu mogao trositi
   * tudi racun kod Anthropica.
   */
  const baza = await bazaNaPosluzitelju();
  const {
    data: { user },
  } = await baza.auth.getUser();

  if (!user) {
    return NextResponse.json({ greska: "Nisi prijavljen." }, { status: 401 });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { greska: "AI jos nije spojen — fali ANTHROPIC_API_KEY." },
      { status: 503 },
    );
  }

  let recenica: unknown;
  try {
    ({ recenica } = await request.json());
  } catch {
    return NextResponse.json({ greska: "Neispravan zahtjev." }, { status: 400 });
  }

  if (typeof recenica !== "string" || recenica.trim().length < 3) {
    return NextResponse.json({ greska: "Reci nesto duze." }, { status: 400 });
  }

  try {
    const odgovor = await razumij(recenica);

    if (odgovor.stop_reason === "refusal") {
      return NextResponse.json(
        { greska: "Claude je odbio obraditi ovu rečenicu." },
        { status: 422 },
      );
    }

    if (odgovor.stop_reason !== "end_turn" || !odgovor.parsed_output) {
      return NextResponse.json(
        { greska: "Nisam uspio razumjeti. Probaj reći drugačije." },
        { status: 422 },
      );
    }

    return NextResponse.json({ razumio: odgovor.parsed_output });
  } catch (greska) {
    if (greska instanceof Anthropic.AuthenticationError) {
      return NextResponse.json(
        { greska: "ANTHROPIC_API_KEY nije valjan." },
        { status: 503 },
      );
    }
    if (greska instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { greska: "Previše zahtjeva odjednom. Pokušaj za koju sekundu." },
        { status: 429 },
      );
    }
    console.error("AI ruta:", greska);
    return NextResponse.json(
      { greska: "AI trenutno ne odgovara." },
      { status: 502 },
    );
  }
}
