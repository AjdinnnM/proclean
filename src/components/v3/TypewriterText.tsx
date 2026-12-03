"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  text: string;
  className?: string;
  delay?: number; // ms prije nego kucanje krene
  speed?: number; // ms po znaku
}

/**
 * Naslov koji se "otipka" znak po znak.
 *
 * Koristi se unutar <h1> na stranicama usluga, pa je važno kako izgleda
 * prije nego JavaScript odradi svoje:
 *
 * 1. Tekst je odmah ispisan i vidljiv. Prije je stajao u spanu s klasom
 *    opacity-0, pa je naslov bio nevidljiv svakome kome skripta ne krene —
 *    a Googleu je u naslovu ostajala i definicija CSS animacije.
 * 2. Kursor je samo ukras, nosi aria-hidden da ga čitač ekrana preskoči.
 * 3. Animacija se pokreće tek nakon hidracije i poštuje postavku
 *    "smanji animacije" u sustavu.
 */
export function TypewriterText({ text, className, delay = 300, speed = 55 }: Props) {
  const [ispisano, setIspisano] = useState(text);
  const [animira, setAnimira] = useState(false);
  const [gotovo, setGotovo] = useState(true);
  const ref = useRef<HTMLSpanElement>(null);
  const krenulo = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Tko je tražio manje animacija — dobiva gotov naslov, bez kucanja.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setAnimira(true);
    setIspisano("");
    setGotovo(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || krenulo.current) return;
        krenulo.current = true;
        observer.disconnect();

        setTimeout(() => {
          let i = 0;
          const interval = setInterval(() => {
            i++;
            setIspisano(text.slice(0, i));
            if (i >= text.length) {
              clearInterval(interval);
              setGotovo(true);
            }
          }, speed);
        }, delay);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [text, delay, speed]);

  return (
    <span ref={ref} className={className}>
      {/* Dok traje kucanje, puni tekst drži širinu da se raspored ne trza. */}
      {animira && !ispisano ? <span className="opacity-0">{text}</span> : ispisano}
      {animira && !gotovo && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block w-[3px] rounded-full bg-[#3B82F6] align-middle"
          style={{ height: "0.85em", animation: "blink 0.9s step-end infinite" }}
        />
      )}
    </span>
  );
}
