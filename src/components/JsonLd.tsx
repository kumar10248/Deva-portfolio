/** Escapes "<" so that content can never close the script element. */
export const JsonLd = ({ data }: { data: Record<string, unknown> }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
        /</g,
        "\\u003c"
      ),
    }}
  />
);
