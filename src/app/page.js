import HeroSection from "../components/HeroSection.jsx";
import FeaturesSection from "../components/FeaturesSection.jsx";
import ConnectSection from "../components/ConnectSection.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import PrivacySection from "../components/PrivacySection.jsx";
import TestimonialsSection from "../components/TestimonialsSection.jsx";
import FAQSection from "../components/FAQSection.jsx";
import Footer from "../components/Footer.jsx";
import PricingSection from "../components/PricingSection.jsx";
import ContactSection from "../components/ContactSection.jsx";
import FaqSchema from "../components/FaqSchema.jsx";
import ProductSchema from "../components/ProductSchema";
import { getPublicCatalog } from "../lib/billing/publicCatalog";

// Fiyat kartları ve şema admin paneldeki katalogdan; sayfa en geç 5 dakikada bir yeniden üretilir.
// Düz metin fiyat özeti ve fiyat soruları ana sayfada yok, /fiyatlandirma sayfasında.
export const revalidate = 300;

export default async function HomePage() {
  const catalog = await getPublicCatalog();
  return (
    <main>
      <FaqSchema />
      <ProductSchema catalog={catalog} />
      {/* Duyuru bandı (LayoutWrapper > SiteBanner) varken üst bölüm bandın hemen altından başlar, yokken menünün altında 2rem boşluk kalır. */}
      <div className="pt-[calc(7rem_-_min(var(--site-banner-h),2rem))]">
        <HeroSection />
        <FeaturesSection />
        <ConnectSection />
        <HowItWorks />
        <PrivacySection />
        <TestimonialsSection />
        <PricingSection initialCatalog={catalog} />
        <FAQSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
