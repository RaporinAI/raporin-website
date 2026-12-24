"use client";

import { useT } from "../lib/i18n";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, Gift, ChartNoAxesColumnIncreasing, CheckCircle2, Link2, PlayCircle, Plus, Radar, Sparkles, Store, TriangleAlert, XCircle } from "lucide-react";
import styles from "./HeroSection.module.css";
import Player, { INTRO } from "./how/Player";
import { HERO_SCENES } from "./how/appScenes";
import { formatTL } from "../lib/billing/catalog";
import { useWelcomeOffer } from "../lib/billing/useWelcomeOffer";
import { PHARMACY_COUNT } from "../lib/productFacts";

const chapter = (index) => ({ ...HERO_SCENES[index], index, total: HERO_SCENES.length });

export default function HeroSection() {
  const t = useT();
  const reduceMotion = useReducedMotion();
  const [pickedScene, setScene] = useState(null);
  const [run, setRun] = useState(0);
  const [jumped, setJumped] = useState(false); // sahneye adım düğmesiyle mi gelindi
  const [playing, setPlaying] = useState(true);
  const stageRef = useRef(null);
  // Hareket azaltma tercihinde, kullanıcı bir adım seçene kadar son (sonuç) sahnesi sabit gösterilir.
  const scene = pickedScene ?? (reduceMotion ? HERO_SCENES.length - 1 : 0);
  const activeScene = HERO_SCENES[scene];
  const nextScene = (scene + 1) % HERO_SCENES.length;
  // Sayfa açılınca ilk sahne doğrudan başlar; sonraki her geçişte bölüm kartı gösterilir.
  const hasIntro = pickedScene !== null;
  const offer = useWelcomeOffer();

  // Demo yalnızca ekranda görünürken döner.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setPlaying(entry.isIntersecting);
      if (entry.isIntersecting) setRun((value) => value + 1);
    }, { threshold: 0.25 });
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, []);

  const showScene = (index) => {
    setJumped(true);
    setScene(index);
    setRun((value) => value + 1);
  };

  return (
    <section aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.copy}>
            <div className={styles.eyebrow}>
              <Store aria-hidden="true" size={16} /> {t("ECZANELER İÇİN")}
            </div>
            <h1 id="hero-title" className={styles.title}>
              {t("Reçete ve Rapor Kontrolünde")}
              <span>{t("Yapay Zekâ Desteği")}</span>
            </h1>
            <p className={styles.description}>
              <strong>{t("Yapay zekâ ile reçete ve rapor kontrolünü saniyelere indirin.")}</strong>{" "}
              {t("RaporinAI yalnızca raporlu reçeteleri değil, A, B ve C grubundaki tüm reçeteleri güncel SUT kurallarına göre otomatik analiz eder; doz ve rapor uyumsuzluklarını tespit eder, nedenini açıkça gösterir. Kesinti risklerini faturalandırmadan önce fark edin.")}
            </p>

            <ul className={styles.benefits}>
              <li><span className={styles.benefitIcon}><Link2 aria-hidden="true" size={19} /></span>{t("Medula entegrasyonu")}</li>
              <li><span className={styles.benefitIcon}><Radar aria-hidden="true" size={19} /></span>{t("Canlı Takip")}</li>
              <li><span className={styles.benefitIcon}><ChartNoAxesColumnIncreasing aria-hidden="true" size={19} /></span>{t("Toplu Reçete Analizi")}</li>
            </ul>

            {offer?.credits > 0 ? (
              // Tek odak: hoş geldin hediyesi + kayıt düğmesi bir arada. Miktar admin panelden gelir; kredi kapalıysa
              // ya da bilinmiyorsa yalnızca düğme çizilir.
              <div className={styles.offer}>
                <span className={styles.offerIcon}>
                  <Gift aria-hidden="true" size={24} />
                </span>
                <div className={styles.offerText}>
                  <p className={styles.offerLabel}>{t("Hoş geldin hediyesi")}</p>
                  <p className={styles.offerAmount}>
                    <span>{t(`${formatTL(offer.credits)} kredi`)}</span> {t("ücretsiz")}
                  </p>
                  <p className={styles.offerNote}>{t("Kredi kartı gerekmez")}</p>
                </div>
                <Link href="/kayit" className={`${styles.primary} ${styles.offerButton}`}>
                  {t("Ücretsiz kayıt ol")}
                  <ArrowRight aria-hidden="true" size={19} />
                </Link>
              </div>
            ) : (
              <div className={styles.actions}>
                <Link href="/kayit" className={styles.primary}>
                  {t("Ücretsiz başla")}
                  <ArrowRight aria-hidden="true" size={19} />
                </Link>
              </div>
            )}
            <div className={styles.meta}>
              <a href="#nasil-calisir" className={styles.watch}>
                <PlayCircle aria-hidden="true" size={20} />
                {t("Nasıl çalıştığını gör")}
              </a>
              <span className={styles.metaDivider} aria-hidden="true" />
              <div className={styles.proof}>
                <span className={styles.pharmacyIcons} aria-hidden="true">
                  <span><Store size={19} /></span>
                  <span><Store size={19} /></span>
                  <span><Store size={19} /></span>
                </span>
                <p>
                  <strong>{t(PHARMACY_COUNT)}</strong> {t("eczane")}
                  <span>{t("RaporinAI kullanıyor")}</span>
                </p>
              </div>
            </div>
          </div>

          <div ref={stageRef} className={styles.stage}>
            <Plus aria-hidden="true" className={styles.cross} size={65} strokeWidth={5} />
            <Plus aria-hidden="true" className={`${styles.cross} ${styles.crossSmall}`} size={43} strokeWidth={5} />
            <div aria-hidden="true" className={styles.annotation}>
              {t("Eczanenizin")} <br />{t("yapay zeka asistanı.")}
              <svg viewBox="0 0 40 48" fill="none"><path d="M11 3C32 19 27 28 13 39m0 0 2-12m-2 12 13-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>

            <div className={styles.device}>
              <div className={styles.frame}>
                <span aria-hidden="true" className={styles.camera} />
                <div className={styles.screen}>
                  <Player scene={activeScene} run={run} playing={playing} still={Boolean(reduceMotion)} onEnd={() => { setJumped(false); setScene(nextScene); }}
                    intro={hasIntro ? { ...chapter(scene), fade: jumped } : undefined} outro={chapter(nextScene)} />
                </div>
              </div>
              <div aria-hidden="true" className={styles.base} />
            </div>

            <div className={styles.result}>
              <div className={styles.resultHeading}>
                <span><Sparkles aria-hidden="true" size={17} /> {t("Açıklamalı analiz")}</span>
                <small>{t("SUT kriterlerine göre")}</small>
              </div>
              <ul className={styles.resultGrid} aria-label={t("Analizde gösterilen sonuç türleri")}>
                <li className={styles.status}><CheckCircle2 aria-hidden="true" size={19} /> {t("Uygun")}</li>
                <li className={styles.status}><TriangleAlert aria-hidden="true" size={19} /> {t("Dikkat edilmeli")}</li>
                <li className={styles.status}><XCircle aria-hidden="true" size={19} /> {t("Uygun değil")}</li>
              </ul>
            </div>

            <div className="sr-only" aria-live="polite" aria-atomic="true">
              <h2>{t(activeScene.heading)}</h2>
              <p>{t(activeScene.text)}</p>
            </div>
            <div role="group" aria-label={t("Nasıl çalışır adımları")} className={styles.tabs}>
              {HERO_SCENES.map((item, index) => (
                <button key={item.id} type="button" aria-pressed={index === scene} onClick={() => showScene(index)} className={styles.tab}>
                  {index === scene && playing && !reduceMotion && (
                    <span key={run} aria-hidden="true" className={styles.tabProgress} style={{ animationDuration: `${item.duration + (hasIntro ? INTRO * 1000 : 0)}ms` }} />
                  )}
                  <span aria-hidden="true" className={styles.tabNumber}>{index + 1}</span><span className={styles.tabLabel}>{t(item.label)}</span>
                </button>
              ))}
            </div>

          </div>
        </div>
        <div aria-hidden="true" className={styles.signature}>{t("TEKNOLOJİYLE DAHA GÜÇLÜ ECZANELER")}</div>
      </div>

    </section>
  );
}
