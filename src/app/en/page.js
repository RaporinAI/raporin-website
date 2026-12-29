import HeroSection from "../../components/HeroSection.jsx";
import FeaturesSection from "../../components/FeaturesSection.jsx";
import ConnectSection from "../../components/ConnectSection.jsx";
import HowItWorks from "../../components/HowItWorks.jsx";
import PrivacySection from "../../components/PrivacySection.jsx";
import TestimonialsSection from "../../components/TestimonialsSection.jsx";
import FAQSection from "../../components/FAQSection.jsx";
import Footer from "../../components/Footer.jsx";
import PricingSection from "../../components/PricingSection.jsx";
import ContactSection from "../../components/ContactSection.jsx";
import { getPublicCatalog } from "../../lib/billing/publicCatalog";

// Türkçe ana sayfanın (src/app/page.js) aynısı: aynı bileşenler, metinler EnglishProvider'dan (en/layout.js) İngilizce.
// Yeni bölüm eklenince iki sayfaya da eklenir. İndekslenmediği için ürün ve SSS şeması basılmaz.
export const revalidate = 300;

export default async function HomePageEN() {
  const catalog = await getPublicCatalog();
  return (
    <main>
      <div className="pt-28">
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
