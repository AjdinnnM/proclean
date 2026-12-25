import { dohvatiPodsjetnike, dohvatiPisma } from "@/lib/portal/podaci";
import { Popisi } from "./Popisi";

/**
 * Podsjetnici i pisma. Oba popisa dolaze iz baze; prekidac i filteri
 * ostaju u pregledniku.
 */
export const dynamic = "force-dynamic";

export default async function PodsjetniciPage() {
  const [podsjetnici, pisma] = await Promise.all([
    dohvatiPodsjetnike(),
    dohvatiPisma(),
  ]);
  return <Popisi podsjetnici={podsjetnici} pisma={pisma} />;
}
