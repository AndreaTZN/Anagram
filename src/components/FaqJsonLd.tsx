import { SITE_URL, WEBSITE_ID, serializeJsonLd } from "@/lib/structured-data";

type Props = {
  path: string;
  items: { question: string; answer: string }[];
};

// Render once per page, not inside the Faq components: some case pages mount
// the same FAQ in both the release and backstage tabs.
export default function FaqJsonLd({ path, items }: Props) {
  const url = `${SITE_URL}${path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
    />
  );
}
