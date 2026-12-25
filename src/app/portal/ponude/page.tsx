import { dohvatiPonude } from "@/lib/portal/podaci";
import { Popis } from "./Popis";

/**
 * Ponude. Citanje na posluzitelju, filteri i pretraga u pregledniku.
 */
export const dynamic = "force-dynamic";

export default async function PonudePage() {
  const ponude = await dohvatiPonude();
  return <Popis ponude={ponude} />;
}
