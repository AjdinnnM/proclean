import { dohvatiKlijente } from "@/lib/portal/podaci";
import { Obrazac } from "./Obrazac";

/**
 * Rucni unos posla. Ostaje uz AI, jer se tipkanjem ponekad ide brze
 * nego recenicom — i jer AI treba internet, a ovo ne.
 */
export const dynamic = "force-dynamic";

export default async function NoviPosaoPage() {
  const klijenti = await dohvatiKlijente();
  return <Obrazac klijenti={klijenti} />;
}
