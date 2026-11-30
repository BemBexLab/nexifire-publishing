import structuredData from "@/data/structured-data.json";

type JsonLd = Record<string, unknown>;

const schemas = structuredData as unknown as {
  global: JsonLd;
  pages: Record<string, JsonLd>;
};

function JsonLdScript({ data }: { data: JsonLd }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function GlobalStructuredData() {
  return <JsonLdScript data={schemas.global} />;
}

export function PageStructuredData({ path }: { path: string }) {
  const data = schemas.pages[path];

  return data ? <JsonLdScript data={data} /> : null;
}
