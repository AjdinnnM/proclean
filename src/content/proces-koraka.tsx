import type { Korak } from "@/components/v3/ProcessFlow";

/**
 * Cetiri koraka od upita do ciscenja.
 *
 * Stoje ovdje, a ne u svakoj stranici, jer je put do nas isti bez
 * obzira na uslugu. Dok su bili prepisani po stranicama, izmjena na
 * jednoj nije stizala do ostalih.
 */
export const KORACI: Korak[] = [
  {
    n: "1",
    title: "Zatražite pregled",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H8l-4 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z" />
        <path d="M8 9h8" /><path d="M8 13h5" />
      </svg>
    ),
  },
  {
    n: "2",
    title: "Dolazimo na procjenu",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" />
        <path d="m8.4 11.3 1.9 1.9 3.3-3.4" />
      </svg>
    ),
  },
  {
    n: "3",
    title: "Dobivate ponudu",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5" /><path d="M9 13h6" /><path d="M9 17h4" />
      </svg>
    ),
  },
  {
    n: "4",
    title: "Krećemo s čišćenjem",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="m11 3 1.7 4.6L17 9l-4.3 1.4L11 15l-1.7-4.6L5 9l4.3-1.4z" />
        <path d="M18 14v4" /><path d="M16 16h4" /><path d="M6 17v3" /><path d="M4.5 18.5h3" />
      </svg>
    ),
  },
];
