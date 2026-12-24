"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useT } from "../../lib/i18n";
import a from "./app.module.css";

// Canlandırma oynatıcısı. Sahneler ekran görüntüsü değil, uygulama arayüzünün canlı öğelerle kurulmuş hâlidir:
// tek bir saat (saniye) akar, sahne o andaki durumu çizer (sayaç, satır sonucu, açılan panel), imleç de
// sahnedeki düğmeyi (data-t) bulup üstüne gider ve basar. Duraklatınca saat durur.
// Arayüz büyütülüp küçültülmez; kabın genişliğine göre üç dizilişten biriyle (lg, md, sm) çizilir.
const LAYOUTS = [
  { size: "sm", max: 520, width: 430 },
  { size: "md", max: 860, width: 820 },
  { size: "lg", max: Infinity, width: 1120 },
];
const TICK = 1 / 30;
const TRAVEL = 0.9; // imlecin bir hedefe gidiş süresi
const PRESS = 0.18;
const RIPPLE = 0.7;
// Bölüm kartı: önceki sahnenin sonunda ekrana girer (CARD_IN), yeni sahne başlamadan INTRO saniye kalır, son CARD_OUT'ta çekilir.
export const INTRO = 2.3;
const CARD_IN = 0.45;
const CARD_OUT = 0.65;

const clamp = (value) => Math.max(0, Math.min(1, value));
const smooth = (p) => p * p * p * (10 - 15 * p + 6 * p * p);

/** i. hedefe gidiş süresi. Önceki durak yakınsa kısalır; yalnızca üstünde durulan yerden, biraz bekledikten sonra ayrılır. */
const travel = (steps, i) => {
  const previous = steps[i - 1];
  if (!previous) return TRAVEL;
  return Math.min(TRAVEL, previous[2] === undefined ? (steps[i][0] - previous[0]) * 0.65 : steps[i][0] - previous[2]);
};

/** Sahnenin o anki durumu: `after(sn)`, `ramp(baş, son)` (0-1; yavaş başlar, hızlanır, yumuşak biter) ve imlecin üstünde olduğu öğe için `target(ad)`. */
function snapshot(scene, time, still) {
  const steps = scene.cursor ?? [];
  const index = still ? -1 : steps.findLastIndex(([arrive]) => time >= arrive - 0.12);
  const step = steps[index];
  const leaving = steps[index + 1] && time > steps[index + 1][0] - travel(steps, index + 1) + 0.12;
  return {
    time,
    after: (s) => time >= s,
    between: (from, to) => time >= from && time < to,
    ramp: (from, to) => {
      const p = clamp((time - from) / (to - from));
      return p === 1 ? 1 : 0.3 * p + 0.7 * smooth(p);
    },
    target: (name) => ({
      "data-t": name,
      "data-hover": (step?.[1] === name && !leaving) || undefined,
      "data-down": (step?.[1] === name && step[2] !== undefined && time >= step[2] && time < step[2] + PRESS) || undefined,
    }),
  };
}

/** İki sahne arasında ekranı kaplayan bölüm başlığı. */
function ChapterCard({ card, phase }) {
  const t = useT();
  return (
    <div className={a.chapter} data-phase={phase} data-fade={(card.fade && phase === "hold") || undefined}>
      <span className={a.aurora}><i /><i /><i /></span>
      <span className={a.chapterIcon}><card.Icon size={34} strokeWidth={1.6} /></span>
      <b><span>{t(card.label)}</span></b>
      <p>{t(card.tagline)}</p>
      <span className={a.chapterDots}>{Array.from({ length: card.total }, (_, i) => <i key={i} data-on={i === card.index || undefined} />)}</span>
    </div>
  );
}

function Stage({ scene, layout, playing, still, onEnd, intro, outro }) {
  const duration = scene.duration / 1000;
  const canvasRef = useRef(null);
  const cursorRef = useRef(null);
  const start = intro && !still ? -INTRO : 0; // eksi saniyelerde bölüm kartı durur
  const clock = useRef(start);
  const places = useRef([]);
  const endRef = useRef(onEnd);
  const [time, setTime] = useState(start);
  const { scale, width, height, size } = layout;

  useEffect(() => { endRef.current = onEnd; }, [onEnd]);

  /** Hedefin tuvaldeki yeri: [x, y] oranı ya da data-t adı. Öğe henüz çizilmediyse null. */
  const locate = useCallback((target) => {
    const canvas = canvasRef.current;
    if (Array.isArray(target)) return { x: target[0] * width, y: target[1] * height };
    const el = canvas?.querySelector(`[data-t="${target}"]`);
    if (!el) return null;
    const box = canvas.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const wide = r.width / scale > 260;
    return { x: (r.left - box.left + r.width * (wide ? 0.3 : 0.55)) / scale, y: (r.top - box.top + r.height * 0.6) / scale };
  }, [scale, width, height]);

  const moveCursor = useCallback((now) => {
    const el = cursorRef.current;
    const steps = scene.cursor;
    if (!el || !steps) return;
    // Varılan yer sabitlenir: basılan düğme kapanan panelle birlikte kayarsa imleç peşinden gitmez.
    const at = (i) => {
      if (i < 0) return (places.current.start ??= locate(scene.start ?? [0.6, 0.85]) ?? locate([0.6, 0.85]));
      if (now < steps[i][0] || !places.current[i]) places.current[i] = locate(steps[i][1]) ?? places.current[i];
      return places.current[i] ?? at(i - 1);
    };
    const i = steps.findLastIndex(([arrive], n) => now >= arrive - travel(steps, n));
    const from = at(i - 1);
    const to = i < 0 ? from : at(i);
    const p = i < 0 ? 1 : smooth(clamp((now - steps[i][0]) / travel(steps, i) + 1));
    // Elle hareket ettirilmiş gibi hafif kavisli yol.
    const bend = Math.sin(p * Math.PI) * 0.09;
    const x = from.x + (to.x - from.x) * p + (to.y - from.y) * bend;
    const y = from.y + (to.y - from.y) * p - (to.x - from.x) * bend;
    const press = steps[i]?.[2] !== undefined && now >= steps[i][2] && now < steps[i][2] + PRESS;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translateZ(0)`;
    el.dataset.down = press;
    el.dataset.ripple = steps[i]?.[2] !== undefined && now >= steps[i][2] && now < steps[i][2] + RIPPLE;
  }, [scene, locate]);

  useEffect(() => {
    if (still || !playing) return undefined;
    let frame;
    let last;
    const loop = (now) => {
      clock.current += last === undefined ? 0 : Math.min(0.1, (now - last) / 1000);
      last = now;
      setTime(Math.min(duration, Math.floor(clock.current / TICK) * TICK));
      moveCursor(clock.current);
      if (clock.current >= duration) {
        endRef.current?.();
        return;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [playing, still, duration, moveCursor]);

  const { Content } = scene;
  return (
    <div ref={canvasRef} className={a.canvas} data-size={size} data-still={still || undefined} style={{ width, height, transform: `scale(${scale})` }}>
      <Content ui={snapshot(scene, still ? duration : time, still)} size={size} />
      {!still && scene.cursor && (
        <span ref={cursorRef} className={a.cursor}>
          <i />
          <svg viewBox="0 0 16 20" width="20" height="25">
            <path d="M1 1v15l4-3.6 2.7 6 2.6-1.2-2.6-5.8H13z" fill="#0b1220" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </span>
      )}
      {!still && intro && time < 0 && <ChapterCard card={intro} phase={time < -CARD_OUT ? "hold" : "out"} />}
      {!still && outro && time >= duration - CARD_IN && <ChapterCard card={outro} phase="in" />}
    </div>
  );
}

/**
 * @param run     Artınca sahne baştan oynar.
 * @param playing false iken saat durur.
 * @param still   Hareket azaltma tercihi: sahnenin son hâli sabit gösterilir.
 * @param intro   Sahneden önce gösterilecek bölüm kartı: { Icon, label, tagline, index, total, fade }.
 *                `fade`: önceki sahne kartla bitmediyse (adıma basıldıysa) kart belirerek gelir.
 * @param outro   Sahnenin sonunda ekrana giren, sıradaki bölümün kartı (sıradaki sahne aynı kartla başlar).
 * @param onEnd   Sahne bitince çağrılır; sıradakine geçmek çağıranın işidir.
 */
export default function Player({ scene, run, playing = true, still = false, onEnd, intro, outro }) {
  const rootRef = useRef(null);
  const [layout, setLayout] = useState(null);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width: w, height: h } = entry.contentRect;
      if (!w || !h) return;
      const { size, width } = LAYOUTS.find((l) => w < l.max);
      const scale = w / width;
      setLayout({ size, width, scale, height: h / scale });
    });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={a.root} aria-hidden="true">
      {layout && <Stage key={`${run}-${scene.id}-${layout.size}`} scene={scene} layout={layout} playing={playing} still={still} onEnd={onEnd} intro={intro} outro={outro} />}
    </div>
  );
}
