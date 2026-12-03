"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Variant = "up" | "fade" | "left" | "right";

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: keyof React.JSX.IntrinsicElements;
  /** Animation style. "up" = fade + translateY, "fade" = opacity only, "left"/"right" = slide from side. */
  variant?: Variant;
};

/**
 * Namjerno kratak pomak.
 *
 * Prije je bio 24–28 px uz 800 ms, pa je svaki odlomak vidljivo "uskakao" i
 * stranica je djelovala kao niz skočnih prozora. Sada je pomak jedva primjetan
 * i služi samo da sadržaj ne bljesne naglo — ne da privlači pažnju na sebe.
 */
const HIDDEN: Record<Variant, React.CSSProperties> = {
  up:    { opacity: 0, transform: "translate3d(0, 10px, 0)" },
  fade:  { opacity: 0, transform: "translate3d(0, 0, 0)" },
  left:  { opacity: 0, transform: "translate3d(-12px, 0, 0)" },
  right: { opacity: 0, transform: "translate3d(12px, 0, 0)" },
};

/** Koliko traje pojavljivanje. Kratko = smireno. */
const TRAJANJE_MS = 420;

/**
 * Gornja granica za kaskadno odgađanje.
 *
 * Stranice su prosljeđivale odgode do 550 ms, pa su se elementi pojavljivali
 * jedan po jedan dok korisnik već gleda dalje. Ovime kaskada ostaje, ali se
 * cijela grupa složi gotovo odjednom.
 */
const MAX_ODGODA_MS = 150;
const VISIBLE: React.CSSProperties = {
  opacity: 1,
  transform: "translate3d(0, 0, 0)",
};

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  variant = "up",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  // Start visible — SSR safe (text readable even if JS doesn't run)
  const [visible, setVisible] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion — skip animation
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    // After hydration, start hidden then animate when scrolled into view
    setHydrated(true);
    setVisible(false);

    // Hard fallback — always show after 1.4 s regardless of scroll
    const fallback = setTimeout(() => setVisible(true), 1400);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            clearTimeout(fallback);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -80px 0px" },
    );
    observer.observe(el);

    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  const Component = Tag as "div";
  const style: React.CSSProperties = hydrated
    ? {
        ...(visible ? VISIBLE : HIDDEN[variant]),
        // Sve odvojeno, bez skraćenog "transition" — miješanje skraćenog i
        // pojedinačnog zapisa React prijavljuje kao grešku u konzoli.
        transitionProperty: "opacity, transform",
        transitionDuration: `${TRAJANJE_MS}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: visible ? `${Math.min(delay, MAX_ODGODA_MS)}ms` : "0ms",
        willChange: "opacity, transform",
      }
    : { opacity: 1 };

  return (
    <Component ref={ref as React.Ref<HTMLDivElement>} style={style} className={cn(className)}>
      {children}
    </Component>
  );
}
