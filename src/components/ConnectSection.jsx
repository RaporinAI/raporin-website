"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaLink } from "react-icons/fa";
import { ArrowRight, Coffee, House, Umbrella } from "lucide-react";
import { useT } from "../lib/i18n";
import ConnectScene from "./connect/ConnectScene";

// Raporin Connect: Medula'ya eczane dışından, eczanede açık duran bilgisayar üzerinden girilir (masaüstü 2.9.0).
const PLACES = [
  { id: "ev", Icon: House, label: "Evde" },
  { id: "kafe", Icon: Coffee, label: "Kafede" },
  { id: "yazlik", Icon: Umbrella, label: "Yazlıkta" },
];

export default function ConnectSection() {
  const t = useT();
  const [place, setPlace] = useState("ev");
  const [run, setRun] = useState(0); // 0: henüz görünmedi; her artışta hat bir kez çizilir
  const stageRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setRun(1);
      observer.disconnect();
    }, { threshold: 0.3 });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  const pick = (id) => {
    setPlace(id);
    setRun((value) => value + 1);
  };

  // Cümle ürün adıyla başlar, ad renkli yazılır (İngilizcede ad cümlenin ortasındadır).
  const [before, after] = t("Raporin Connect ile").split("Raporin Connect");

  return (
    <section id="raporin-connect" aria-labelledby="connect-title" className="relative overflow-hidden bg-gradient-to-b from-[#E8FFFB] via-white to-white py-24">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-1/3 h-96 w-96 rounded-full bg-teal-200/25 blur-3xl" />
        <div className="absolute -right-20 top-10 h-96 w-96 rounded-full bg-emerald-200/25 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-[1168px] px-4 sm:px-6">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {/* İkon uygulama menüsündeki Raporin Connect ikonuyla aynıdır. */}
          <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-[20px] bg-gradient-to-br from-[#17C6A3] to-[#0F918B] text-white shadow-[0_16px_32px_-14px_rgba(15,145,139,0.8)]">
            <FaLink size={28} aria-hidden="true" />
            <span className="absolute -right-6 -top-2 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-teal-800 shadow-sm ring-1 ring-teal-200">{t("Yeni")}</span>
          </span>
          <h2 id="connect-title" className="mt-7 text-balance text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
            {before}<span className="bg-gradient-to-r from-[#12A897] to-[#0F918B] bg-clip-text text-transparent">Raporin Connect</span>{after}{" "}
            <span className="sm:block">{t("Medula her yerde yanınızda.")}</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">{t("İster evden, ister kafeden, ister tatilden.")}</p>
        </motion.div>

        <div role="group" aria-label={t("Nereden bağlanıyorsunuz?")} className="mx-auto mt-9 flex w-fit gap-1 rounded-full bg-white p-1 shadow-sm ring-1 ring-teal-100">
          {PLACES.map(({ id, Icon, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === place}
              onClick={() => pick(id)}
              className={`flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-5 ${
                id === place ? "bg-[#0B7F77] text-white" : "text-gray-600 hover:bg-teal-50 hover:text-gray-900"
              }`}
            >
              <Icon size={16} aria-hidden="true" /> {t(label)}
            </button>
          ))}
        </div>

        <div ref={stageRef} className="mx-auto mt-10 max-w-[1040px]">
          <ConnectScene place={place} run={run} />
        </div>

        <div className="mt-12 flex flex-col items-center gap-3">
          <Link href="/kayit" className="inline-flex items-center gap-2 rounded-2xl bg-[#0B7F77] px-7 py-3.5 font-semibold text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-0.5 hover:bg-[#086a63] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700">
            {t("Ücretsiz başla")} <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <p className="text-sm text-gray-600">{t("RaporinAI'ye dahil, ek ücreti yok.")}</p>
        </div>
      </div>
    </section>
  );
}
