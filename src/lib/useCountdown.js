"use client";
import { useEffect, useState } from "react";
import { countdownPhase } from "./countdown";

/**
 * Bitişe kalan süre; her saniye güncellenir, süre dolunca durur.
 *
 * @param endsAt bitiş anı (ISO metin); yoksa msLeft 0 ve aşama "ended" döner
 * @param clockOffset sunucu saati − bilgisayar saati (ms); bilgisayarın saati yanlışsa sayaç yine doğru çalışır
 * @returns {{ msLeft: number, phase: "calm" | "warning" | "urgent" | "ended" }}
 */
export function useCountdown(endsAt, clockOffset = 0) {
  const end = endsAt ? new Date(endsAt).getTime() : null;
  const [now, setNow] = useState(() => Date.now() + clockOffset);
  useEffect(() => {
    if (end == null) return undefined;
    const tick = () => setNow(Date.now() + clockOffset);
    tick();
    const timer = window.setInterval(() => {
      tick();
      if (Date.now() + clockOffset >= end) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [end, clockOffset]);
  const msLeft = end == null ? 0 : Math.max(0, end - now);
  return { msLeft, phase: countdownPhase(msLeft) };
}
