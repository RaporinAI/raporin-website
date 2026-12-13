// Sunucu tarafı herkese açık katalog: sayfalar fiyatları ilk HTML'de admin paneldeki güncel hâliyle çizer
// (arama motorları ve yapay zeka araçları JavaScript çalıştırmadan görsün). Sonuç 5 dakika önbellekte kalır;
// sayfalar da `revalidate = 300` ile yenilenir. Backend'e ulaşılamazsa statik paketlere (pricingPlans.js) düşer.
import { BACKEND_URL } from "../auth/session";
import { STATIC_CATALOG, catalogFromBody } from "./catalog";

export const CATALOG_REVALIDATE_SECONDS = 300;

export async function getPublicCatalog() {
  try {
    const response = await fetch(`${BACKEND_URL}/api/public/billing/catalog`, {
      headers: { "X-Client-Version": "web" },
      next: { revalidate: CATALOG_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(3000),
    });
    if (!response.ok) return STATIC_CATALOG;
    return catalogFromBody(await response.json());
  } catch {
    return STATIC_CATALOG;
  }
}
