import type { Metadata } from "next";
import { HeaderV3 } from "@/components/v3/HeaderV3";
import { FooterV3 } from "@/components/v3/FooterV3";
import { GalleryV3 } from "@/components/v3/GalleryV3";
import { abs } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Galerija radova — Pro Clean Zagreb",
  description: "Pogledajte naše radove — čišćenje stubišta, garaža, pranje prozora i čišćenje nakon izgradnje. Zagreb i okolica.",
  alternates: { canonical: abs("/galerija") },
};

export default function GalerijaPage() {
  return (
    <>
      <HeaderV3 />
      <main>
        <GalleryV3 kaoNaslovStranice />
      </main>
      <FooterV3 />
    </>
  );
}
