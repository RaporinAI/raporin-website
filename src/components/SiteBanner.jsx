"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Clock, X } from "lucide-react";
import { BetaOfferBanner } from "./billing/BetaOffer";
import { loadCatalogShared } from "../lib/billing/catalog";
import { useSessionFlag } from "../lib/auth/useSessionFlag";
import { bannerCta, loadBannerShared } from "../lib/banners";
import { clockLabel, remainingLabel } from "../lib/countdown";
import { useCountdown } from "../lib/useCountdown";

// Bandın göründüğü yerler: HOME yalnızca ana sayfa, ALL_PAGES bütün sayfalar. Ödeme sayfaları ve İngilizce site
// LayoutWrapper'da zaten ayrılır (menü de yok). Giriş, masaüstünden gelen giriş (/giris/masaustu), şifre ve e-posta
// doğrulama ekranları tek işe odaklı akışlardır, bant orada gösterilmez.
const HIDDEN_PATHS = ["/giris", "/sifremi-unuttum", "/reset-password", "/verify-email"];

const DISMISS_KEY = "rp_banner_dismissed";

// Renkler admin panel önizlemesi ve masaüstüyle aynıdır; değişirse hepsi birlikte değişir.
const THEMES = {
  PROMO: { background: "linear-gradient(90deg, #E8590C, #D6336C)", text: "text-white", cta: "bg-white text-[#C2255C] hover:bg-white/90" },
  INFO: { background: "linear-gradient(90deg, #1C7ED6, #1864AB)", text: "text-white", cta: "bg-white text-[#1864AB] hover:bg-white/90" },
  SUCCESS: { background: "linear-gradient(90deg, #2F9E44, #2B8A3E)", text: "text-white", cta: "bg-white text-[#2B8A3E] hover:bg-white/90" },
  WARNING: { background: "linear-gradient(90deg, #FAB005, #F59F00)", text: "text-[#3B2F00]", cta: "bg-[#3B2F00] text-white hover:bg-[#3B2F00]/85" },
  DARK: { background: "linear-gradient(90deg, #1E293B, #0F172A)", text: "text-white", cta: "bg-white text-[#0F172A] hover:bg-white/90" },
};

// Beyaz yazının açık turuncu/yeşil uçlarda okunması için hafif gölge.
const WHITE_TEXT_SHADOW = "[text-shadow:0_1px_1px_rgb(0_0_0/0.18)]";

// Rozet, geri sayım ve kapatma düğmesinin yarı saydam zemini: beyaz yazılı temalarda beyaz, sarıda koyu kahve.
// (currentColor + saydamlık color-mix ister; desteklemeyen tarayıcıda zemin yazıyla aynı renk olurdu.)
const TINTS = {
  light: {
    badge: "bg-[rgba(255,255,255,0.2)]",
    hover: "hover:bg-[rgba(255,255,255,0.18)]",
    countdown: {
      calm: "bg-[rgba(255,255,255,0.14)]",
      warning: "bg-[rgba(255,255,255,0.24)]",
      urgent: "bg-[rgba(255,255,255,0.3)] ring-1 ring-[rgba(255,255,255,0.75)] site-banner-urgent",
    },
  },
  dark: {
    badge: "bg-[rgba(59,47,0,0.14)]",
    hover: "hover:bg-[rgba(59,47,0,0.12)]",
    countdown: {
      calm: "bg-[rgba(59,47,0,0.1)]",
      warning: "bg-[rgba(59,47,0,0.16)]",
      urgent: "bg-[rgba(59,47,0,0.2)] ring-1 ring-[rgba(59,47,0,0.6)] site-banner-urgent",
    },
  },
};

const isHidden = (pathname) => HIDDEN_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));

function readDismissed() {
  try {
    return window.localStorage.getItem(DISMISS_KEY);
  } catch {
    return null;
  }
}

/**
 * Menünün hemen altında, kaydırınca menüye yapışık kalan bant. Sayfa akışında durur: menü sabit olduğu için
 * sayfaların üst boşluğu menüyü karşılar, bant da içeriği kendi yüksekliği kadar aşağı iter. Yüksekliği
 * `--site-banner-h` olarak yazılır; yapışık kenar menüleri ve bağlantıyla kaydırma bu kadar aşağıda durur.
 */
function StickyBar({ children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--site-banner-h", `${element.getBoundingClientRect().height}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--site-banner-h");
    };
  }, []);
  return (
    <div ref={ref} className="sticky top-20 z-40">
      {children}
    </div>
  );
}

/** Ana sayfada fiyatlandırmaya yumuşak kaydırır; bant ve menü bölümün başlığını örtmesin. */
function scrollToPricing(event) {
  const section = document.getElementById("fiyatlandirma");
  if (!section) return;
  event.preventDefault();
  const bannerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-banner-h")) || 0;
  const top = section.getBoundingClientRect().top + window.scrollY - (80 + bannerHeight + 16);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
}

function CtaButton({ banner, theme, isHome }) {
  const target = bannerCta(banner);
  if (!target) return null;
  const className = `inline-flex min-h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-semibold [text-shadow:none] shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${theme.cta}`;
  const content = (
    <>
      {banner.ctaLabel}
      <ArrowRight aria-hidden="true" size={15} />
    </>
  );
  if (target.kind === "external") {
    return (
      <a href={target.href} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
        <span className="sr-only"> (yeni sekmede açılır)</span>
      </a>
    );
  }
  const href = target.kind === "pricing" ? "/#fiyatlandirma" : target.href;
  return (
    <Link href={href} onClick={target.kind === "pricing" && isHome ? scrollToPricing : undefined} className={className}>
      {content}
    </Link>
  );
}

function AdminBanner({ banner, clockOffset, isHome, dismissed, onDismiss }) {
  const { msLeft, phase: countdownPhase } = useCountdown(banner.endsAt, clockOffset);
  // Bitişi olmayan bandın tek aşaması vardır; kapatılınca bir daha açılmaz.
  const phase = banner.endsAt ? countdownPhase : "calm";
  if (phase === "ended") return null;
  const dismissKey = `${banner.id}:${phase}`;
  if (banner.dismissible && dismissed === dismissKey) return null;

  const theme = THEMES[banner.theme] ?? THEMES.PROMO;
  const whiteText = theme.text === "text-white";
  const tint = whiteText ? TINTS.light : TINTS.dark;
  const showCountdown = Boolean(banner.showCountdown && banner.endsAt);
  const hasCta = Boolean(bannerCta(banner));

  return (
    <StickyBar>
      <div
        role="region"
        aria-label={banner.badge ? `Duyuru: ${banner.badge}` : "Duyuru"}
        style={{ background: theme.background }}
        className={`${theme.text} ${whiteText ? WHITE_TEXT_SHADOW : ""}`}
      >
        <div className="mx-auto flex max-w-[1536px] items-center gap-2 px-3 py-2 sm:px-6 lg:px-10">
          {/* Kapatma düğmesi sağdayken içerik ortada kalsın diye solda eşit boşluk */}
          {banner.dismissible && <span aria-hidden="true" className="hidden w-8 shrink-0 sm:block" />}
          <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center text-sm sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-4">
            <p className="flex min-w-0 max-w-full items-center justify-center gap-2">
              {banner.badge && (
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold tracking-[.1em] uppercase ${tint.badge}`}>
                  {banner.badge}
                </span>
              )}
              <span className="min-w-0 truncate sm:whitespace-normal">
                <strong className="font-bold">{banner.title}</strong>
                {/* Telefonda bant iki satırda kalsın diye açıklama yalnızca ekran okuyucuya okunur. */}
                {banner.message && <span className="font-medium max-sm:sr-only"> — {banner.message}</span>}
              </span>
            </p>
            {(showCountdown || hasCta) && (
              <div className="flex items-center justify-center gap-3">
                {showCountdown && (
                  <span
                    role="timer"
                    aria-label={`Bitişe ${remainingLabel(msLeft)} kaldı`}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-bold tabular-nums ${tint.countdown[phase] ?? tint.countdown.calm}`}
                  >
                    <Clock aria-hidden="true" size={14} />
                    <span aria-hidden="true">{clockLabel(msLeft)}</span>
                  </span>
                )}
                <CtaButton banner={banner} theme={theme} isHome={isHome} />
              </div>
            )}
          </div>
          {banner.dismissible && (
            <button
              type="button"
              onClick={() => onDismiss(dismissKey)}
              aria-label="Duyuruyu kapat"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-current ${tint.hover}`}
            >
              <X aria-hidden="true" size={18} />
            </button>
          )}
        </div>
      </div>
    </StickyBar>
  );
}

/**
 * Sitenin üstündeki duyuru bandı: admin panel → Banner ve Reklamlar ekranından yönetilir (backend önceliğe göre sıralar, ilki
 * gösterilir). Giriş yapmış beta üyesine (kişisel katalogda betaOfferEndsAt gelir) ana sayfada onun yerine kendi
 * %50 indirimi gösterilir. Bant yoksa hiçbir şey çizilmez; veri gelene kadar da yer ayrılmaz.
 */
export default function SiteBanner() {
  const pathname = usePathname();
  const hidden = isHidden(pathname);
  const isHome = pathname === "/";
  const session = useSessionFlag();
  const [feed, setFeed] = useState(null);
  const [beta, setBeta] = useState(null);
  const [dismissed, setDismissed] = useState(null);

  // Bant sayfalar arasında paylaşılır (bir dakika); giriş/çıkışta yeniden alınır (lib/banners.js).
  useEffect(() => {
    if (hidden) return undefined;
    let cancelled = false;
    loadBannerShared().then((result) => {
      if (cancelled) return;
      setDismissed(readDismissed());
      setFeed(result);
    });
    return () => {
      cancelled = true;
    };
  }, [hidden, pathname]);

  // Beta bandı yalnızca ana sayfada; oturum yoksa beta üyesi olamaz, katalog beklenmez.
  useEffect(() => {
    if (!isHome) return undefined;
    let cancelled = false;
    const catalog = session ? loadCatalogShared() : Promise.resolve(null);
    catalog.then((result) => {
      if (!cancelled) setBeta({ session, endsAt: result?.betaOfferEndsAt ?? null });
    });
    return () => {
      cancelled = true;
    };
  }, [isHome, session]);

  if (hidden || !feed) return null;

  if (isHome) {
    // Giriş yapmış kullanıcıda katalog gelene kadar bekle: yanlış bandı gösterip değiştirmeyelim.
    if (!beta || beta.session !== session) return null;
    if (beta.endsAt) {
      return (
        <StickyBar>
          <BetaOfferBanner endsAt={beta.endsAt}>
            <Link
              href="/#fiyatlandirma"
              onClick={scrollToPricing}
              className="hidden items-center gap-1.5 rounded-full bg-white px-3.5 py-1 font-semibold ring-1 ring-current/20 transition hover:bg-white/70 sm:inline-flex"
            >
              Paketleri incele <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </BetaOfferBanner>
        </StickyBar>
      );
    }
  }

  const { banner } = feed;
  if (!banner) return null;
  if (banner.websitePlacement !== "ALL_PAGES" && !isHome) return null;

  const dismiss = (key) => {
    setDismissed(key);
    try {
      window.localStorage.setItem(DISMISS_KEY, key);
    } catch {
      // Gizli sekmede depolama kapalı olabilir: bant bu sayfa açıkken kapalı kalır.
    }
  };

  return (
    <AdminBanner key={banner.id} banner={banner} clockOffset={feed.clockOffset} isHome={isHome} dismissed={dismissed} onDismiss={dismiss} />
  );
}
