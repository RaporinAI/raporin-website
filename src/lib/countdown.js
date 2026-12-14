// Geri sayım yardımcıları: beta indirimi (BetaOffer) ve admin paneldeki duyuru bandı (SiteBanner) ortak kullanır.

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

/**
 * Geri sayımın aşaması: son 72 saatte uyarı, son 24 saatte acil.
 *
 * @returns {"calm" | "warning" | "urgent" | "ended"}
 */
export function countdownPhase(msLeft) {
  if (msLeft <= 0) return "ended";
  if (msLeft <= DAY) return "urgent";
  if (msLeft <= 3 * DAY) return "warning";
  return "calm";
}

/** Kalan süre parçaları. */
export function splitDuration(msLeft) {
  const total = Math.max(0, Math.floor(msLeft / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** "3 gün 4 saat" / "5 saat 12 dakika" / "12 dakika": kısa, okunur kalan süre. */
export function remainingLabel(msLeft) {
  const { days, hours, minutes } = splitDuration(msLeft);
  if (days > 0) return hours > 0 ? `${days} gün ${hours} saat` : `${days} gün`;
  if (hours > 0) return minutes > 0 ? `${hours} saat ${minutes} dakika` : `${hours} saat`;
  return `${Math.max(1, minutes)} dakika`;
}

const pad = (value) => String(value).padStart(2, "0");

/** "3 gün 04:12:40"; bir günden az kaldıysa "04:12:40". */
export function clockLabel(msLeft) {
  const { days, hours, minutes, seconds } = splitDuration(msLeft);
  const clock = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  return days > 0 ? `${days} gün ${clock}` : clock;
}
