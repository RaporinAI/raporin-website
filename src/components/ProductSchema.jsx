import { buildSoftwareSchema } from "../lib/productFacts";
import { homeFaqs } from "../lib/homeFaqs";
import { pricingFacts } from "../lib/billing/pricingFacts";

// Ürün bilgileri görünür olan sayfalarda kullanılır; hukuki sayfalarda basılmaz. Fiyatlar sayfayla aynı katalogdan.
export default function ProductSchema({ catalog, description = homeFaqs[0].questions[0].a }) {
  const offers = catalog ? pricingFacts(catalog).offers : null;
  const schema = { "@context": "https://schema.org", ...buildSoftwareSchema({ description, offers }) };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />;
}
