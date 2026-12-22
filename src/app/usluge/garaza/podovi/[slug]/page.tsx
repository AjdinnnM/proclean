import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { PODOVI, nadiPod } from "@/content/garaza-podovi";
import { SITE_URL, abs } from "@/lib/site-url";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return PODOVI.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pod = nadiPod(slug);
  if (!pod) return {};
  const naslov = `Čišćenje garaže — ${pod.naziv} | Pro Clean Zagreb`;
  return {
    title: naslov,
    description: `${pod.kratko} Kako Pro Clean strojno pere ${pod.naziv.toLowerCase()} u garažama u Zagrebu.`,
    alternates: { canonical: abs(`/usluge/garaza/podovi/${pod.slug}`) },
    openGraph: {
      title: naslov,
      description: pod.kratko,
      url: abs(`/usluge/garaza/podovi/${pod.slug}`),
      siteName: "Pro Clean Zagreb",
      locale: "hr_HR",
      type: "article",
      images: [{ url: abs(pod.slika), width: 1200, height: 630, alt: pod.slikaAlt }],
    },
  };
}

export default async function PodPage({ params }: Props) {
  const { slug } = await params;
  const pod = nadiPod(slug);
  if (!pod) notFound();

  const ostali = PODOVI.filter((p) => p.slug !== pod.slug);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Pro Clean", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Čišćenje garaža", item: abs("/usluge/garaza") },
      { "@type": "ListItem", position: 3, name: pod.naziv, item: abs(`/usluge/garaza/podovi/${pod.slug}`) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-b from-[#FAFAF7] via-[#FAFAF7] to-white pt-4 lg:pt-6 pb-14 lg:pb-20">
        <div className="max-w-5xl mx-auto px-5">
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            <Link href="/" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Pro Clean</Link>
            <span className="text-gray-300">›</span>
            <Link href="/usluge/garaza" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">Čišćenje garaža</Link>
            <span className="text-gray-300">›</span>
            <span className="text-xs text-gray-500 font-medium">{pod.naziv}</span>
          </div>

          <Reveal variant="fade" className="relative rounded-[18px] lg:rounded-[24px] overflow-hidden shadow-xl shadow-black/10">
            <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[16/8]">
              <Image
                src={pod.slika}
                alt={pod.slikaAlt}
                fill
                priority
                className="object-cover hero-zoom-in"
                sizes="(min-width:1024px) 1000px, 100vw"
              />
            </div>
          </Reveal>

          <Reveal variant="up" delay={120} className="mt-7 max-w-3xl">
            <span className="inline-block bg-[#3B82F6] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
              {pod.oznaka}
            </span>
            <h1
              className="font-semibold text-[#0A0A0A] text-[30px] sm:text-[40px] lg:text-[52px] leading-[1.05] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              {pod.naziv} <span className="italic font-normal text-[#3B82F6]">u garaži.</span>
            </h1>
            <p className="text-[15px] lg:text-[17px] text-[#3F3F3F] mt-4 leading-[1.65]">{pod.kratko}</p>
          </Reveal>
        </div>
      </section>

      {/* ── UVOD ── */}
      <section className="bg-white py-14 lg:py-18">
        <div className="max-w-3xl mx-auto px-5 space-y-5">
          {pod.uvod.map((odlomak) => (
            <p key={odlomak} className="text-[15px] lg:text-[16px] text-[#3F3F3F] leading-[1.75]">{odlomak}</p>
          ))}
        </div>
      </section>

      {/* ── NA ŠTO NAILAZIMO ── */}
      <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-14 lg:py-18">
        <div className="max-w-3xl mx-auto px-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Na što nailazimo</p>
          <h2
            className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[34px] leading-[1.1] tracking-[-0.02em] mb-8"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Što stvarno stoji na ovom podu
          </h2>
          <div className="space-y-4">
            {pod.problemi.map((p, i) => (
              <Reveal key={p.naslov} delay={i * 80} variant="up">
                <div className="rounded-[16px] bg-white border border-black/5 p-5 lg:p-6">
                  <h3 className="font-semibold text-[#0A0A0A] text-[16px] lg:text-[17px] mb-1.5 tracking-tight" style={{ fontFamily: "var(--font-v3-display)" }}>
                    {p.naslov}
                  </h3>
                  <p className="text-[14.5px] text-[#3F3F3F] leading-[1.65]">{p.opis}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── KAKO RADIMO ── */}
      <section className="bg-[#FAFAF7] py-14 lg:py-18">
        <div className="max-w-3xl mx-auto px-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Kako radimo</p>
          <h2
            className="font-semibold text-[#0A0A0A] text-[26px] lg:text-[34px] leading-[1.1] tracking-[-0.02em] mb-8"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Redoslijed na terenu
          </h2>
          <ol className="space-y-3.5">
            {pod.postupak.map((korak, i) => (
              <Reveal as="li" key={korak} delay={i * 70} variant="up" className="flex items-start gap-3.5 text-[15px] text-[#3F3F3F] leading-[1.6]">
                <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full bg-[#DBEAFE] text-[#3B82F6] flex items-center justify-center text-[12px] font-bold">
                  {i + 1}
                </span>
                {korak}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── POŠTENO ── */}
      <section className="bg-white py-14 lg:py-18">
        <div className="max-w-3xl mx-auto px-5">
          <Reveal variant="up" className="rounded-[20px] border border-[#BFDBFE] bg-[#EFF6FF] p-6 lg:p-8">
            <h2
              className="font-semibold text-[#0A0A0A] text-[19px] lg:text-[22px] tracking-tight mb-3"
              style={{ fontFamily: "var(--font-v3-display)" }}
            >
              Što možemo obećati, a što ne
            </h2>
            <p className="text-[15px] text-[#3F3F3F] leading-[1.7]">{pod.posteno}</p>
          </Reveal>
        </div>
      </section>

      {/* ── OSTALI PODOVI ── */}
      <section className="bg-gradient-to-b from-white to-[#FAFAF7] py-14 lg:py-18">
        <div className="max-w-5xl mx-auto px-5">
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#3B82F6] font-medium mb-4">Ostali podovi</p>
          <div className="grid sm:grid-cols-3 gap-4">
            {ostali.map((o) => (
              <Link
                key={o.slug}
                href={`/usluge/garaza/podovi/${o.slug}`}
                className="group block rounded-[16px] overflow-hidden border border-black/5 bg-white hover:border-[#BFDBFE] hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[16/10]">
                  <Image src={o.slika} alt={o.slikaAlt} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(min-width:640px) 300px, 100vw" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#0A0A0A] text-[15px] tracking-tight" style={{ fontFamily: "var(--font-v3-display)" }}>
                    {o.naziv}
                  </h3>
                  <p className="text-[13px] text-[#6B7280] mt-1 leading-[1.5]">{o.oznaka}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-[#FAFAF7] pb-16 lg:pb-20">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h2
            className="font-semibold text-[#0A0A0A] text-[28px] lg:text-[38px] leading-[1.05] tracking-[-0.02em] mb-4"
            style={{ fontFamily: "var(--font-v3-display)" }}
          >
            Niste sigurni koji pod imate?
          </h2>
          <p className="text-[15px] text-[#3F3F3F] leading-[1.65] mb-8">
            Pošaljite fotografiju na WhatsApp i recimo vam odmah — i što se na njemu realno može postići.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center bg-[#3B82F6] text-white font-medium px-7 py-4 rounded-full hover:bg-[#2563EB] active:scale-[0.97] transition-all text-[15px] shadow-lg"
            >
              Zatraži besplatnu ponudu
            </Link>
            <a
              href="tel:+385994840416"
              className="inline-flex items-center justify-center border-2 border-gray-200 text-gray-700 font-medium px-6 py-4 rounded-full hover:border-blue-400 hover:text-[#3B82F6] transition-all text-[14px]"
            >
              099 484 0416
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
