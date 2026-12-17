import type { Metadata } from "next";
import HomepageNavbar from "@/components/HomepageNavbar";
import HomepageMotion from "@/components/HomepageMotion";
import HeroSection from "@/components/HeroSection";
import SectionChanger from "@/components/SectionChanger";
import ProcessSection from "@/components/ProcessSection";
import PortfolioSection from "@/components/PortfolioSection";
import ServicesCarouselSection from "@/components/ServicesCarouselSection";
import AboutSection from "@/components/AboutSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION, DEFAULT_OG_IMAGE, homeStructuredData } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
    languages: { "id-ID": "/", "x-default": "/" },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

/** Composed homepage; interaction stays inside its section components. */
export default function Home() {
  return (
    <>
      <JsonLd id="home-webpage-schema" data={homeStructuredData} />
      <HomepageMotion />
      <HomepageNavbar />
      <main className="homepage">
        <HeroSection />
        <SectionChanger />
        <ProcessSection />
        <PortfolioSection />
        <ServicesCarouselSection />
        <AboutSection showMoreLink />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
