import type { Metadata } from "next";
import Image from "next/image";
import HomepageMotion from "@/components/HomepageMotion";
import HomepageNavbar from "@/components/HomepageNavbar";
import ProjectsGallery from "@/components/ProjectsGallery";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";
import { dummyProjects } from "@/data/dummy";

export const metadata: Metadata = buildPageMetadata({
  title: "Portofolio Proyek",
  description:
    "Jelajahi berbagai proyek booth, exhibition, dan brand activation Craftivation. Portofolio kontraktor pameran profesional di Indonesia.",
  path: "/projects",
  ogDescription: "Solusi booth Craftivation untuk beragam brand terkemuka.",
});

const activePortfolioSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_URL}/projects#portfolio-list`,
  name: "Portofolio Proyek Craftivation",
  description:
    "Daftar proyek desain dan fabrikasi booth pameran, stage backdrop, dan brand activation oleh Craftivation.",
  itemListElement: dummyProjects
    .filter((p) => p.isActive && p.visible)
    .map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/projects#${project.slug}`,
        name: project.title,
        description: project.description,
        image: `${SITE_URL}${project.image}`,
        creator: { "@id": `${SITE_URL}/#organization` },
        ...(project.location
          ? {
              contentLocation: {
                "@type": "Place",
                name: project.location,
              },
            }
          : {}),
        ...(project.type ? { genre: project.type } : {}),
        ...(project.year ? { dateCreated: project.year } : {}),
      },
    })),
};

const expertise = [
  {
    title: "Material tepat guna dan berkualitas tinggi",
    image: "/assets/project-material.svg",
    alt: "Detail struktur dan material booth yang dirancang dengan presisi",
  },
  {
    title: "Profesional, cekatan dan bertanggungjawab",
    image: "/assest/Photo 1.png",
    alt: "Pekerja tim instalasi Craftivation",
  },
  {
    title: "Instalasi dan tepat waktu",
    image: "/assest/Photo 2.png",
    alt: "Proses fabrikasi dan instalasi presisi oleh tim Craftivation",
  },
] as const;

/** Dedicated project.svg page; the gallery uses the exact API/SQLite collection
 * used by the homepage.
 */
export default function ProjectsPage() {
  return (
    <>
      <SectionPageJsonLd
        id="projects-page-schema"
        path="/projects"
        type="CollectionPage"
        name="Portofolio Proyek | Craftivation"
        description="Eksplorasi portofolio desain dan fabrikasi booth pameran komersial, exhibition stand, dan brand activation presisi tinggi dari Craftivation."
        breadcrumbs={[{ name: "Portofolio Proyek", path: "/projects" }]}
      />
      <JsonLd id="projects-portfolio-list-schema" data={activePortfolioSchema} />
      <HomepageMotion />
      <HomepageNavbar variant="projects" />
      <main className="homepage projectsPage">
        <section className="projectsHero" id="projects-top" aria-labelledby="projects-hero-title">
          <div className="projectsHero__shell">
            <div className="projectsHero__copy">
              <p className="font-[family-name:var(--font-arsenal)] text-[13px] md:text-[15px] tracking-[0.2em] uppercase text-[#4B002B] font-bold mb-1">
                Portofolio Proyek
              </p>
              <h1 id="projects-hero-title">Solusi booth Craftivation<br /> untuk beragam brandmu</h1>
              <p>DIPERCAYA OLEH LEBIH DARI PULUHAN BRAND</p>
            </div>
            <div className="projectsHero__art">
              <div className="projectsHero__hex">
                <Image
                  src="/assets/project-hero.svg"
                  alt="Konsep booth Craftivation dengan display produk dan lantai kayu"
                  fill
                  unoptimized
                  priority
                  sizes="(max-width: 850px) 87vw, 560px"
                  className="projectsHero__visual"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="projectsBanner" aria-label="Partner booth untuk brand Anda">
          <Image
            src="/assets/project-banner.svg"
            alt="Ruang exhibition dengan pengunjung dan instalasi display produk"
            fill
            unoptimized
            sizes="100vw"
            className="projectsBanner__image"
          />
          <div className="projectsBanner__shade" aria-hidden="true" />
          <p>Partner untuk optimalkan booth brandmu</p>
        </section>

        <ProjectsGallery />

        <section className="projectsExpertise" aria-label="Keunggulan Craftivation">
          <div className="projectsExpertise__track" role="region" aria-label="Keunggulan Craftivation" tabIndex={0}>
            {[0, 1, 2, 3].map((groupIndex) => (
              <div
                className="projectsExpertise__group"
                key={groupIndex}
                aria-hidden={groupIndex > 0 ? "true" : undefined}
              >
                {expertise.map((item, index) => (
                  <article className="projectsExpertise__card" key={`${item.title}-${index}`}>
                    <Image src={item.image} alt={item.alt} fill unoptimized sizes="(max-width: 650px) 72vw, 380px" />
                    <span className="projectsExpertise__shade" aria-hidden="true" />
                    <h2>{item.title}</h2>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
