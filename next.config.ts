import path from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

/**
 * Korijen projekta, izveden iz položaja ove datoteke.
 *
 * Bez ovoga Turbopack sam traži korijen tako da ide prema gore dok ne
 * nađe lockfile. U kućnoj mapi stoji zalutali `package-lock.json`, pa je
 * za korijen uzimao `/Users/<korisnik>` i pratio Desktop, Documents,
 * Downloads, Library i sve ostalo. Posljedica je bila da je poslužitelj
 * trošio memoriju dok se sam ne restartira, a jedan zahtjev za stranicom
 * znao je trajati i sedam minuta umjesto pola sekunde.
 */
const korijen = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: { root: korijen },
};

export default nextConfig;
