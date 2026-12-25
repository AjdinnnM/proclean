import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

/**
 * Veza s bazom na posluzitelju, za zaslone koji se crtaju unaprijed.
 *
 * Cita prijavu iz kolacica, pa upiti idu u ime prijavljenog korisnika i
 * pravila u bazi i dalje vrijede.
 */
export async function bazaNaPosluzitelju() {
  const kolacici = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return kolacici.getAll();
        },
        setAll(novi) {
          try {
            for (const { name, value, options } of novi) {
              kolacici.set(name, value, options);
            }
          } catch {
            // Zaslon koji se samo cita ne smije mijenjati kolacice.
            // Osvjezavanje prijave tada odradi middleware.
          }
        },
      },
    },
  );
}
