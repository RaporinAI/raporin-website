// Duyuru bandı verisi: admin panelde yönetilir, tarayıcı sitenin kendi /api/banners route'undan okur.
import { hasSessionFlag } from "./auth/sessionFlag";

/**
 * İlk bant (backend önceliğe göre sıralar) ve saat farkı.
 *
 * @returns {Promise<{ banner: object | null, clockOffset: number }>} clockOffset: sunucu saati − bilgisayar saati (ms)
 */
async function loadBanner() {
  try {
    const response = await fetch("/api/banners", { cache: "no-store" });
    const receivedAt = Date.now();
    if (!response.ok) return { banner: null, clockOffset: 0 };
    const body = await response.json();
    const serverTime = body?.serverTime ? new Date(body.serverTime).getTime() : NaN;
    const banner = Array.isArray(body?.banners) ? (body.banners.find((item) => item?.id != null && item?.title) ?? null) : null;
    return { banner, clockOffset: Number.isFinite(serverTime) ? serverTime - receivedAt : 0 };
  } catch {
    return { banner: null, clockOffset: 0 };
  }
}

// Sayfalar arasında gezinirken bant bir kez istenir; bir dakikadan eski sonuç yeniden alınır. Giriş/çıkış olunca
// (oturum işareti değişince) atılır: bantlar eczaneye göre süzülür.
let shared = null;
let sharedAt = 0;
let sharedSession = null;

export function loadBannerShared() {
  const session = hasSessionFlag();
  if (!shared || session !== sharedSession || Date.now() - sharedAt > 60_000) {
    sharedAt = Date.now();
    sharedSession = session;
    shared = loadBanner();
  }
  return shared;
}

const SITE_HOSTS = new Set(["raporin.com", "www.raporin.com"]);

/**
 * Bandın düğmesinin gideceği yer.
 *
 * @returns {{ kind: "pricing" } | { kind: "internal", href: string } | { kind: "external", href: string } | null}
 */
export function bannerCta(banner) {
  if (!banner?.ctaLabel) return null;
  if (banner.ctaTarget === "PRICING") return { kind: "pricing" };
  if (banner.ctaTarget !== "URL" || !banner.ctaUrl) return null;
  const raw = String(banner.ctaUrl).trim();
  // Sitenin kendi yolu: "/hesabim", "/#fiyatlandirma" ("//başka-alan" başka sitedir)
  if (raw.startsWith("/") && !raw.startsWith("//")) return { kind: "internal", href: raw };
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const sameSite = SITE_HOSTS.has(url.hostname) || (typeof window !== "undefined" && url.host === window.location.host);
  if (sameSite) return { kind: "internal", href: `${url.pathname}${url.search}${url.hash}` || "/" };
  return { kind: "external", href: url.href };
}
