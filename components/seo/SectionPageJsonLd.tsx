import JsonLd from "@/components/seo/JsonLd";
import { buildPageGraph, type BreadcrumbItem } from "@/lib/seo";

interface SectionPageJsonLdProps {
  id?: string;
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "ItemPage";
  breadcrumbs: BreadcrumbItem[];
}

/**
 * Merender JSON-LD @graph (WebPage + BreadcrumbList) yang terhubung ke
 * entitas #website, #organization, dan #localbusiness untuk setiap halaman pilar.
 */
export default function SectionPageJsonLd({
  id,
  path,
  name,
  description,
  type = "WebPage",
  breadcrumbs,
}: SectionPageJsonLdProps) {
  const graph = buildPageGraph({
    path,
    name,
    description,
    type,
    breadcrumbs,
  });

  const safeId =
    id ?? `page-schema-${path.replace(/^\/+/, "").replace(/[^a-z0-9]+/gi, "-") || "home"}`;

  return <JsonLd id={safeId} data={graph} />;
}
