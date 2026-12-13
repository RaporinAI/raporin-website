import { homeFaqs } from "../lib/homeFaqs";

export default function FaqSchema({ faqs = homeFaqs, id = "https://raporin.com/#sss" }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.flatMap(({ questions }) => questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    }))),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
