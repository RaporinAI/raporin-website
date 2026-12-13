import HeroSection from "../components/HeroSection.jsx";
import FeaturesSection from "../components/FeaturesSection.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import TestimonialsSection from "../components/TestimonialsSection.jsx";
import FAQSection from "../components/FAQSection.jsx";
import Footer from "../components/Footer.jsx";
import PricingSection from "../components/PricingSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import FaqSchema from "../components/FaqSchema.jsx";
import ProductSchema from "../components/ProductSchema";
import LaunchBanner from "../components/LaunchBanner.jsx";
import { getPublicCatalog } from "../lib/billing/publicCatalog";

// Fiyat kartları ve şema admin paneldeki katalogdan; sayfa en geç 5 dakikada bir yeniden üretilir.
// Düz metin fiyat özeti ve fiyat soruları ana sayfada yok, /fiyatlandirma sayfasında.
export const revalidate = 300;

export default async function HomePage() {
  const catalog = await getPublicCatalog();
  return (
    <main className="[&_:target]:scroll-mt-32">
      <FaqSchema />
      <ProductSchema catalog={catalog} />
      <div className="pt-28">
        <LaunchBanner />
        <HeroSection />
        <FeaturesSection />
        <HowItWorks />
        <TestimonialsSection />
        <PricingSection initialCatalog={catalog} />
        <FAQSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
