/**
 * Single Source of Truth untuk identitas entitas brand Craftivation.
 * Digunakan oleh Metadata, JSON-LD Knowledge Graph, Sitemap, Footer, dan IndexNow.
 */

export const CANONICAL_SITE_URL = "https://www.craftivation.com";

/**
 * Memastikan canonical domain produksi selalu menggunakan https://www.craftivation.com
 * dan tidak pernah jatuh ke subdomain preview (*.vercel.app) atau localhost.
 */
function resolveCanonicalSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return CANONICAL_SITE_URL;

  try {
    const parsed = new URL(raw);
    const host = parsed.hostname.toLowerCase();
    if (
      host.endsWith(".vercel.app") ||
      host === "localhost" ||
      host === "127.0.0.1"
    ) {
      return CANONICAL_SITE_URL;
    }
    return `${parsed.protocol}//${parsed.host}`.replace(/\/+$/, "");
  } catch {
    return CANONICAL_SITE_URL;
  }
}

export const SITE_URL = resolveCanonicalSiteUrl();

export const BRAND = {
  siteUrl: SITE_URL,
  canonicalHost: "www.craftivation.com",
  name: "Craftivation",
  legalName: "Craftivation (Unit PT Sinergi Muda Arsa)",
  parentOrganization: {
    id: "https://www.arsalynk.com/#organization",
    name: "Arsalynk",
    legalName: "PT Sinergi Muda Arsa",
    url: "https://www.arsalynk.com/",
  },
  tagline: "Kontraktor Pameran, Desain & Fabrikasi Booth Exhibition",
  title:
    "Craftivation | Kontraktor Pameran, Desain & Fabrikasi Booth Exhibition",
  description:
    "Craftivation adalah kontraktor pameran profesional di Indonesia yang membantu brand merancang dan mengeksekusi booth, exhibition, dan brand activation presisi tinggi dari konsep hingga instalasi.",
  alternateNames: [
    "Craftivation Exhibition Contractor",
    "Craftivation Indonesia",
    "craftivation.com",
  ],
  areaServed: "Indonesia",
  inLanguage: "id-ID",
  phone: "+62 823-2230-8719",
  whatsappUrl: "https://wa.me/6282322308719",
  email: "corporate@craftivation.com",
  logo: {
    url: "/icon.png",
    width: 512,
    height: 512,
    caption: "Craftivation Exhibition Contractor",
  },
  favicon: "/favicon.ico",
  heroImage: {
    url: "/assets/hero-booth.webp",
    width: 1200,
    height: 630,
    alt: "Craftivation Exhibition Contractor - Desain dan Fabrikasi Booth Pameran",
  },
  office: {
    name: "Business Office",
    streetAddress:
      "Menara Rajawali 26th Floor, Jl. DR. Ide Anak Agung Gde Agung",
    addressLocality: "Jakarta Selatan",
    addressRegion: "DKI Jakarta",
    postalCode: "12950",
    addressCountry: "ID",
    geo: {
      latitude: -6.2289,
      longitude: 106.8283,
    },
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=Menara+Rajawali+Mega+Kuningan+Jakarta",
  },
  workshop: {
    name: "Craftivation Production Workshop",
    streetAddress:
      "Kavling Tiga Belas, Jl. Djaman Nairin, Sasak Panjang, Tajurhalang",
    addressLocality: "Bogor",
    addressRegion: "Jawa Barat",
    postalCode: "16936",
    addressCountry: "ID",
    geo: {
      latitude: -6.4674,
      longitude: 106.7481,
    },
    hasMap: "https://maps.app.goo.gl/wMhkBfd8HkyLqMyDA",
  },
  openingHours: {
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ] as const,
    opens: "08:30",
    closes: "18:00",
  },
  sameAs: [
    "https://www.instagram.com/craftivation.io",
    "https://www.threads.com/@craftivation.io",
    "https://www.linkedin.com/company/craftivationio/",
    "https://www.facebook.com/share/1A1biMXH2d/?mibextid=wwXIfr",
    "https://maps.app.goo.gl/wMhkBfd8HkyLqMyDA",
  ],
  socials: {
    instagram: "https://www.instagram.com/craftivation.io",
    threads: "https://www.threads.com/@craftivation.io",
    linkedin: "https://www.linkedin.com/company/craftivationio/",
    facebook: "https://www.facebook.com/share/1A1biMXH2d/?mibextid=wwXIfr",
  },
  knowsAbout: [
    "Craftivation",
    "Kontraktor Booth Pameran",
    "Exhibition Contractor Indonesia",
    "Jasa Pembuatan Booth Pameran",
    "Booth Design and Fabrication",
    "Stand Exhibition Jakarta",
    "Kontraktor Pameran Bogor",
    "Brand Activation Indonesia",
    "Custom Booth Exhibition",
    "Modular Booth Pameran",
    "Event Contractor Indonesia",
    "Fabrikasi Booth Pameran",
    "Desain Booth 3D",
    "Vendor Pameran Indonesia",
  ],
} as const;
