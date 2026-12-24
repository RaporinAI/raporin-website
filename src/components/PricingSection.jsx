"use client";
import { useT } from "../lib/i18n";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PlanCards, { BillingToggle, yearlyToggleProps } from "./pricing/PlanCards";
import PricingInfoLine from "./pricing/PricingInfoLine";
import { formatTL, loadCatalogShared, STATIC_CATALOG } from "../lib/billing/catalog";
import { savePendingPurchase } from "../lib/billing/pendingPurchase";
import { hasSessionFlag } from "../lib/auth/sessionFlag";

/**
 * @param initialCatalog sunucuda alınmış herkese açık katalog (getPublicCatalog): fiyatlar ilk HTML'de güncel olur.
 *                       Tarayıcı yine de kataloğu yeniler (beta üyesi kendi fiyatlarını görür).
 */
export default function PricingSection({ initialCatalog = STATIC_CATALOG, showHeading = true, showCta = true, className = "py-24 bg-gradient-to-b from-white via-[#F8FFFD] to-[#E9FFFB]" }) {
  const t = useT();
  // Yıllık önce: asıl satılan yıllık abonelik.
  const [yearly, setYearly] = useState(true);
  const [catalog, setCatalog] = useState(initialCatalog);
  useEffect(() => {
    loadCatalogShared().then(setCatalog);
  }, []);

  // Satın alma açıksa: oturumu açık kullanıcı doğrudan ödeme sayfasına gider,
  // diğerleri kayıt sayfasına (oradan girişe de geçilebilir). Seçilen paket kayıt, e-posta
  // doğrulama ve giriş boyunca hatırlanır.
  const action = (plan, price) =>
    catalog.purchaseEnabled && price.purchasable && price.id
      ? {
          label: t("Satın al"),
          onClick: () => {
            savePendingPurchase(price.id);
            window.location.assign(hasSessionFlag() ? `/hesabim/satin-al?paket=${price.id}` : "/kayit");
          },
        }
      : null;

  return (
    <section
      id="fiyatlandirma"
      className={className}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Fiyat sayfası kendi başlığını kullanır (showHeading=false). */}
        {showHeading && (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#17C6A3] to-[#0F918B]">
              {t("Fiyatlandırma")}
            </h2>
            <p className="mt-3 text-gray-600">{t("Eczanenizin reçete yoğunluğuna uygun paketi seçin.")}</p>
            <PricingInfoLine t={t} welcomeCredits={catalog.welcomeCredits} className="mt-4" />
          </div>
        )}

        <div className={showHeading ? "mt-10" : ""}>
          <BillingToggle yearly={yearly} onChange={setYearly} {...yearlyToggleProps(catalog.plans)} />
        </div>

        <PlanCards
          plans={catalog.plans}
          yearly={yearly}
          action={action}
          betaEndsAt={catalog.betaOfferEndsAt}
          className="mt-10 md:grid-cols-3"
        />

        {catalog.creditPack && (
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-gray-600">
            {t("Aylık krediniz yetmezse paketinizi istediğiniz an yükseltebilir ya da")}{" "}
            <strong className="font-semibold text-gray-800">{t("ek kredi")}</strong>{t(" alabilirsiniz.")}
          </p>
        )}

        {showCta && (
          <>
            <div className="mt-12 flex justify-center">
              <motion.a
                href="/kayit"
                whileHover={{ scale: 1.02 }}
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#008C87] to-[#00A58E] px-10 text-lg font-semibold text-white shadow-lg shadow-teal-700/20 transition-colors hover:from-teal-800 hover:to-teal-700"
              >
                {t(catalog.welcomeCredits > 0 ? `${formatTL(catalog.welcomeCredits)} ücretsiz krediyle başlayın` : "Ücretsiz başla")} <ArrowRight size={20} />
              </motion.a>
            </div>
            <p className="mt-3 text-center text-sm text-gray-600">
              {t(catalog.welcomeCredits > 0
                ? "Kredi kartı gerekmez · Dakikalar içinde ilk analiz"
                : "Hesap oluşturmak ücretsiz · Kredi kartı gerekmez")}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
