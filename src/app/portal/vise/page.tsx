import Link from "next/link";

/**
 * Više — ono sto ne stane u donju navigaciju.
 *
 * Cetiri taba dolje su namjerno samo cetiri; sve ostalo zivi ovdje, u
 * jednom popisu s velikim redcima koje je lako pogoditi palcem.
 */

const STAVKE = [
  {
    naziv: "Podsjetnici i pisma",
    opis: "Nazvati, čuti se, vidjeti se · praćenje pisama",
    href: "/portal/podsjetnici",
    boja: "#DC2626",
    ikona:
      "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0",
  },
  {
    naziv: "Klijenti",
    opis: "Povijest i promet po klijentu",
    href: "/portal/klijenti",
    boja: "#2563EB",
    ikona:
      "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  },
  {
    naziv: "Ekipa",
    opis: "Tko je gdje danas",
    href: "/portal/ekipa",
    boja: "#16A34A",
    ikona:
      "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  },
  {
    naziv: "Ideje",
    opis: "Bilješke i planovi samo za tebe",
    href: "/portal/ideje",
    boja: "#EA580C",
    ikona: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z",
  },
  {
    naziv: "Postavke",
    opis: "Face ID, obavijesti, Kalendar, Kontakti",
    href: "/portal/postavke",
    boja: "#6B7280",
    ikona:
      "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0 1.2 2.9H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z",
  },
] as const;

export default function VisePage() {
  return (
    <div
      className="flex flex-col gap-4 px-4"
      style={{ paddingTop: "calc(env(safe-area-inset-top, 20px) + 24px)" }}
    >
      <h1 className="text-[34px] font-extrabold leading-[41px] tracking-[-0.6px]">
        Više
      </h1>

      <div className="flex flex-col overflow-hidden rounded-[20px] border border-[var(--p-line)] bg-[var(--p-card)]">
        {STAVKE.map((s, i) => (
          <Link
            key={s.href}
            href={s.href}
            className="flex min-h-[60px] items-center gap-3.5 px-3.5"
            style={{
              borderBottom:
                i === STAVKE.length - 1 ? undefined : "1px solid var(--p-line)",
            }}
          >
            <span
              aria-hidden="true"
              className="flex size-9 flex-none items-center justify-center rounded-[10px]"
              style={{ background: s.boja }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d={s.ikona} />
              </svg>
            </span>

            <span className="flex flex-1 flex-col">
              <span className="text-[17px] font-semibold">{s.naziv}</span>
              <span className="text-sm text-[var(--p-sub)]">{s.opis}</span>
            </span>

            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--p-sub)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 6l6 6-6 6" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}
