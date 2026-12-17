import type { Metadata } from "next";
import HomepageMotion from "@/components/HomepageMotion";
import HomepageNavbar from "@/components/HomepageNavbar";
import ApproachJourney from "@/components/ApproachJourney";
import ApproachServicesSection from "@/components/ApproachServicesSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pendekatan Kerja",
  description:
    "Kenali, Kreasi, Implikasi. Pelajari proses konsultasi, konsep, fabrikasi, dan instalasi booth Craftivation serta pilihan Modular, Versatile, dan Enterprise.",
  path: "/approach",
  ogDescription:
    "Kenali. Kreasi. Implikasi — alur kerja terstruktur Craftivation untuk menghadirkan booth pameran berdaya pikat tinggi.",
});

const approachHowToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "@id": `${SITE_URL}/approach#methodology`,
  name: "Pendekatan Kerja Craftivation: Kenali, Kreasi, Implikasi",
  description:
    "Alur kerja terstruktur Craftivation dari konsultasi kebutuhan brand, desain 3D dan fabrikasi presisi, hingga instalasi booth pameran di venue.",
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Kenali",
      text: "Sesi konsultasi mendalam dan observasi venue untuk menyelaraskan kebutuhan brand dengan solusi teknis booth pameran.",
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Kreasi",
      text: "Perancangan desain 3D hingga fabrikasi material presisi tinggi di workshop produksi untuk paket Modular, Versatile, maupun Enterprise.",
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Implikasi",
      text: "Instalasi booth yang ringkas, tepat waktu, serta evaluasi performa pasca acara untuk memastikan hasil terbaik bagi brand.",
    },
  ],
};

/**
 * Dedicated approach.svg page. The Hub on homepage stays unchanged.
 * No pinned scroll: every step has its own source-derived illustration
 * and short, GIF-like entrance triggered by natural scrolling.
 */
export default function ApproachPage() {
  return (
    <>
      <SectionPageJsonLd
        id="approach-page-schema"
        path="/approach"
        type="WebPage"
        name="Pendekatan Kerja | Craftivation"
        description="Pelajari metodologi Kenali, Kreasi, dan Implikasi Craftivation dalam merancang booth Modular, Versatile, hingga Enterprise berstandar tinggi."
        breadcrumbs={[{ name: "Pendekatan Kerja", path: "/approach" }]}
      />
      <JsonLd id="approach-methodology-schema" data={approachHowToSchema} />
      <HomepageMotion />
      <HomepageNavbar variant="approach" />
      <main className="homepage approachPage">
        <ApproachJourney />
        <ApproachServicesSection />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
