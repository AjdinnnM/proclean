import { HeaderV3 } from "@/components/v3/HeaderV3";
import { HeroV3 } from "@/components/v3/HeroV3";
import { TrustV3 } from "@/components/v3/TrustV3";
import { ServicesV3 } from "@/components/v3/ServicesV3";
import { StoryV3 } from "@/components/v3/StoryV3";
import { PartnersV3 } from "@/components/v3/PartnersV3";
import { FeaturedProjects } from "@/components/v3/FeaturedProjects";
import { TestimonialsV3 } from "@/components/v3/TestimonialsV3";
import { FaqV3, FAQ } from "@/components/v3/FaqV3";
import { ContactV3 } from "@/components/v3/ContactV3";
import { FooterV3 } from "@/components/v3/FooterV3";
import { StickyCTAv3 } from "@/components/v3/StickyCTAv3";
import { naslovnicaJsonLd, faqJsonLd } from "@/lib/schema";

export default function Home() {
  return (
    <>
      {/* Strukturirani podaci — tko smo, gdje radimo, što nudimo. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(naslovnicaJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }} />

      <HeaderV3 />
      <main>
        <HeroV3 />
        <TrustV3 />
        <ServicesV3 />
        <StoryV3 />
        <PartnersV3 />
        <FeaturedProjects />
        <TestimonialsV3 />
        <FaqV3 />
        <ContactV3 />
      </main>
      <FooterV3 />
      <StickyCTAv3 />
    </>
  );
}
