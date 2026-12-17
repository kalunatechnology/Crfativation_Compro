interface JsonLdProps {
  id: string;
  data: Record<string, unknown>;
}

/**
 * Komponen aman untuk merender JSON-LD di Next.js App Router.
 * Meng-escape `<` menjadi `\u003c` untuk mencegah XSS injection.
 */
export default function JsonLd({ id, data }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
