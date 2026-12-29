"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { useT } from "../lib/i18n";
import { privacyFlow } from "../lib/productFacts";
import DataFlowPanel from "./DataFlowPanel";

// Ana sayfadaki KVKK bölümü: hangi bilgi eczanenin bilgisayarında kalır, hangisi analize gider.
// Listeler productFacts.privacyFlow'dan gelir; masaüstünün gönderdiği alanlar değişince orası güncellenir.

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export default function PrivacySection() {
  const t = useT();
  const rows = (items) => items.map((item) => ({ title: t(item) }));
  return (
    <section id="veri-guvenligi" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div className="mx-auto max-w-3xl text-center" {...reveal()}>
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-700 ring-1 ring-teal-100">
            <ShieldCheck size={16} aria-hidden="true" /> {t("KVKK ve veri güvenliği")}
          </span>
          <h2 className="mt-5 text-3xl font-bold text-gray-900 sm:text-4xl">
            {t("Hastanızın kimliği")}{" "}
            <span className="bg-gradient-to-r from-[#17C6A3] to-[#0F918B] bg-clip-text text-transparent">{t("eczanenizde kalır")}</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            {t("Reçeteler aktarılırken hasta ve doktorun kimlik bilgileri daha sizin bilgisayarınızdayken ayıklanır. Sunucularımıza yalnızca analiz için gereken bilgiler gönderilir.")}
          </p>
        </motion.div>

        <motion.div className="mx-auto mt-12 max-w-5xl" {...reveal(0.05)}>
          <DataFlowPanel
            stays={{ title: t("Bilgisayarınızda kalır"), subtitle: t("Sunucularımıza gönderilmez"), items: rows(privacyFlow.stays) }}
            sent={{ title: t("Analize gider"), subtitle: t("SUT kontrolü için gereken bilgiler"), items: rows(privacyFlow.sent) }}
            footer={
              <div className="flex flex-col gap-4 text-sm font-medium text-gray-700 md:flex-row md:items-center md:justify-between">
                <ul className="flex flex-col gap-x-7 gap-y-2.5 sm:flex-row sm:flex-wrap">
                  <li className="inline-flex items-center gap-2"><ShieldCheck size={17} strokeWidth={1.75} className="text-teal-600" aria-hidden="true" /> {t("KVKK'ya uygun")}</li>
                  <li className="inline-flex items-center gap-2"><MapPin size={17} strokeWidth={1.75} className="text-teal-600" aria-hidden="true" /> {t("Kayıtlar Türkiye'de saklanır")}</li>
                </ul>
                <Link href="/veri-guvenligi" className="group inline-flex items-center gap-2 font-semibold text-teal-700 hover:text-teal-900">
                  {t("Verileriniz nasıl korunuyor?")}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            }
          />
          <p className="mt-6 text-center text-sm leading-relaxed text-gray-500">
            {t("Ekibinizin diğer bilgisayarlarında hasta yalnızca baş harfleriyle görünür: A*** Y***")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
