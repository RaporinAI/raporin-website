/**
 * Beta üyelerine özel %50 indirim. Hakkı backend belirler (eczanenin kayıt tarihi ve indirimin son anı):
 * `/api/billing/me` yanıtındaki `betaOffer` ({ endsAt, serverTime }) ve kişisel katalogdaki
 * `betaOfferEndsAt` yalnızca hakkı olan eczanede gelir. Beta fiyatından paket alınınca ya da süre dolunca
 * backend ikisini de göndermez.
 */

const endFormatter = new Intl.DateTimeFormat("tr-TR", {
  day: "numeric",
  month: "long",
  weekday: "long",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Europe/Istanbul",
});

/** "7 Kasım Cumartesi 23:59" */
export const formatOfferEnd = (iso) => endFormatter.format(new Date(iso));

/**
 * Eczanenin gösterilecek beta indirimi: hakkı var, süre dolmamış ve beta fiyatından paket almamış.
 *
 * @param billing GET /api/billing/me yanıtı
 * @returns {{ endsAt: string, clockOffset: number } | null} clockOffset: sunucu saati − bilgisayar saati (ms)
 */
export function activeBetaOffer(billing, receivedAt = Date.now()) {
  const offer = billing?.betaOffer;
  if (!offer?.endsAt) return null;
  const clockOffset = offer.serverTime ? new Date(offer.serverTime).getTime() - receivedAt : 0;
  if (new Date(offer.endsAt).getTime() - (receivedAt + clockOffset) <= 0) return null;
  return { endsAt: offer.endsAt, clockOffset };
}
