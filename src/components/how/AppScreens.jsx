"use client";

import { memo, useEffect, useRef } from "react";
import Image from "next/image";
import {
  ArrowLeft, Bell, CalendarDays, Check, ChevronDown, ChevronRight, CircleCheck, CircleX, ClipboardCheck, Copy, FileSearch, FileText,
  Globe, List, MessageCircle, RefreshCw, Search, Settings, ShieldCheck, Sparkles, SquareArrowOutUpRight, TriangleAlert, X,
} from "lucide-react";
import { FaLink } from "react-icons/fa";
import { useT } from "../../lib/i18n";
import a from "./app.module.css";

// Masaüstü uygulamasının (2.9.0) ekranları, canlı öğelerle. Metinler ve renkler uygulamadakiyle aynıdır; hasta ve
// reçete bilgileri uydurma örnektir. Uygulamanın ekranı değişince buradan güncellenir. Akışlar: appScenes.jsx.

export const VERDICT = { ok: "Uygun", warn: "Dikkat", bad: "Uygun değil" };
const VERDICT_ICON = { ok: Check, warn: TriangleAlert, bad: X };

export const TOTALS = { prescriptions: 214, medicines: 414, reported: 318, ok: 251, warn: 40 };

// no, hasta, tarih, ilaç, raporlu, sonuç, oran
const ROWS = [
  ["ORNEK01", "A*** Y***", "24/12/2026", 3, 2, "ok", "3/3"],
  ["ORNEK02", "M*** K***", "24/12/2026", 4, 3, "bad", "1/4"],
  ["ORNEK03", "S*** D***", "24/12/2026", 1, 1, "ok", "1/1"],
  ["ORNEK04", "H*** A***", "24/12/2026", 2, 1, "warn", "1/2"],
  ["ORNEK05", "R*** T***", "23/12/2026", 1, 1, "ok", "1/1"],
  ["ORNEK06", "E*** Ç***", "23/12/2026", 1, 1, "ok", "1/1"],
  ["ORNEK07", "F*** B***", "23/12/2026", 2, 1, "bad", "1/2"],
  ["ORNEK08", "N*** S***", "23/12/2026", 1, 1, "ok", "1/1"],
  ["ORNEK09", "K*** T***", "23/12/2026", 2, 2, "ok", "2/2"],
  ["ORNEK10", "Z*** A***", "22/12/2026", 1, 1, "ok", "1/1"],
  ["ORNEK11", "B*** U***", "22/12/2026", 3, 1, "ok", "3/3"],
  ["ORNEK12", "C*** E***", "22/12/2026", 2, 2, "warn", "1/2"],
];
// Satırın sonucunun geldiği an (analizin 0-1 arası ilerlemesi)
const settlesAt = (i) => 0.05 + i * 0.065;

const MEDICINES = [
  "GLIFOR 1000 MG 100 FILM TABLET", "BELOC ZOK 50 MG 20 TABLET", "ATOR 40 MG 30 FILM TABLET", "FLUDEX SR 1.5 MG 30 TABLET",
  "PLAVIX 75 MG 28 FILM TABLET", "PAROL 500 MG 20 TABLET", "CORASPIN 100 MG 30 TABLET",
];
const FLAGGED = [
  [0.06, "PLAVIX 75 MG 28 FILM TABLET", "ORNEK02", "bad"],
  [0.2, "ATOR 40 MG 30 FILM TABLET", "ORNEK04", "warn"],
  [0.36, "PLAVIX 75 MG 28 FILM TABLET", "ORNEK07", "bad"],
  [0.52, "ATOR 40 MG 30 FILM TABLET", "ORNEK12", "warn"],
  [0.68, "BELOC ZOK 50 MG 20 TABLET", "ORNEK31", "warn"],
  [0.84, "PLAVIX 75 MG 28 FILM TABLET", "ORNEK46", "bad"],
];

export const Spinner = ({ large }) => <span className={`${a.spinner} ${large ? a.spinnerLarge : ""}`} />;
const Emblem = ({ size = 28 }) => <Image src="/demo/amblem.webp" alt="" width={size} height={size} unoptimized />;
const Badge = ({ verdict, children }) => {
  const t = useT();
  return <span className={a.badge} data-v={verdict}>{t(VERDICT[verdict])}{children}</span>;
};
const Dot = ({ verdict }) => {
  const Icon = VERDICT_ICON[verdict];
  return <span className={a.dot} data-v={verdict}><Icon size={13} strokeWidth={3} /></span>;
};

/** Aşağı kayan bölme. `to`: görünmesi istenen bölümün data-s adı; yer kalmışsa kaymaz. */
function ScrollPane({ to, children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const inner = ref.current;
    const section = to && inner.querySelector(`[data-s="${to}"]`);
    const room = Math.max(0, inner.scrollHeight - inner.parentElement.clientHeight);
    inner.style.transform = `translateY(${-(section ? Math.min(room, Math.max(0, section.offsetTop - 8)) : 0)}px)`;
  }, [to]);
  return <div className={`${a.pane} ${className}`}><div ref={ref} className={a.paneInner}>{children}</div></div>;
}

/* ------------------------------------------------------------------ Uygulama çerçevesi */

/** @param dim arkadaki ekran geri çekilir: "panel" (sağdan çekmece) ya da "modal" (ortada pencere, arkası bulanır) */
export function Shell({ page, size, dim, overlay, children }) {
  const t = useT();
  const MENU = [["Medula", Globe], ["Reçete Kontrol", ClipboardCheck], ["PDF Rapor", FileText], ["Bildirimler", Bell], ["Değerlendirmelerim", MessageCircle], ["Raporin Connect", FaLink]];
  return (
    <div className={a.app}>
      {size !== "sm" && (
        <aside className={a.sidebar}>
          <span className={a.brand}>{size === "lg" ? <Image src="/demo/logo.webp" alt="" width={112} height={23} unoptimized /> : <Emblem />}</span>
          {MENU.map(([label, Icon]) => (
            <span key={label} className={a.menuItem} data-on={label === page || undefined}><Icon size={16} />{size === "lg" && t(label)}</span>
          ))}
        </aside>
      )}
      <div className={a.main} data-dim={dim || undefined}>
        <div className={a.behind}>{children}</div>
        <span className={a.dim} />
        {overlay}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Reçete Kontrol listesi */

const Row = memo(function Row({ index, state, selected, enter, fresh, hover, target }) {
  const t = useT();
  const [no, patient, date, count, reported, verdict, ratio] = ROWS[index];
  const settled = state === "done";
  return (
    <div className={a.row} data-t={target} data-v={settled ? verdict : undefined} data-on={selected || undefined} data-hover={hover || undefined}
      data-enter={enter || undefined} data-fresh={(fresh && settled) || undefined} style={enter ? { animationDelay: `${index * 55}ms` } : undefined}>
      <span className={a.colIcon}><ChevronRight size={14} /></span>
      <b>{no}</b>
      <span className={a.colPatient}>{patient}</span>
      <span className={a.colDate}>{date}</span>
      <span>{count} <small>({reported} {t("raporlu")})</small></span>
      <span>
        {settled ? <Badge verdict={verdict}> {ratio}</Badge>
          : state === "busy" ? <span className={a.badge} data-v="busy"><Spinner /> {t("Analiz ediliyor")}</span>
            : <span className={a.badge}>{t("Kontrol Edilmedi")}</span>}
      </span>
      <span className={a.colDate2}>{settled ? "24/12/2026" : "–"}</span>
    </div>
  );
});

/**
 * @param group    fatura türü seçildi mi; seçilmediyse alanda "Fatura türü" yazar
 * @param period   null: dönem seçilmedi, "empty": seçildi ama aktarılmadı, "loaded": reçeteler listede
 * @param progress analizin ilerlemesi (0-1)
 */
export function PrescriptionList({ ui, size, group = true, groupOpen, period, periodOpen, progress = 0, running, selected, entering }) {
  const t = useT();
  const done = progress >= 1;
  const loaded = period === "loaded";
  const checked = Math.round(TOTALS.medicines * progress);
  const analyzed = Math.round(TOTALS.reported * progress);
  const ok = Math.round(TOTALS.ok * progress);
  const warn = Math.round(TOTALS.warn * progress);
  const percent = `${t.pct[0]}${Math.round(progress * 100)}${t.pct[1]}`;
  const pills = [["all", "Tümü", loaded ? TOTALS.reported : 0, List], ["bad", "Uygun değil", analyzed - ok - warn, CircleX], ["warn", "Dikkat", warn, TriangleAlert], ["ok", "Uygun", ok, CircleCheck]];

  return (
    <div className={a.page}>
      {size !== "sm" && <h4 className={a.pageTitle}>{t("Reçete Kontrol")}</h4>}
      <div className={`${a.card} ${a.toolbar}`}>
        <div className={a.filters}>
          {/* Dar ekranda analiz düğmesi gelince fatura türüne yer kalmaz. */}
          {(size !== "sm" || !loaded) && (
            <div className={a.filter}>
              <span className={a.select} {...ui.target("group")} data-open={groupOpen || undefined}>
                <b>{t(group ? "A Grubu" : "Fatura türü")}</b> <ChevronDown size={14} />
              </span>
              <div className={`${a.menu} ${a.groups}`} data-open={groupOpen || undefined}>
                {["A", "B", "C"].map((name) => <span key={name} {...ui.target(`group${name}`)}><i>{name}</i>{t(`${name} Grubu`)}</span>)}
              </div>
            </div>
          )}
          <div className={a.filter}>
            <span className={a.select} {...ui.target("period")} data-open={periodOpen || undefined}>
              <CalendarDays size={15} className={a.green} /> <b>{t(period ? "Aralık 2026" : "Dönem seçin")}</b> <ChevronDown size={14} />
            </span>
            <div className={a.menu} data-open={periodOpen || undefined}>
              <span {...ui.target("december")}>{t("Aralık 2026")}</span><span>{t("Kasım 2026")}</span><span>{t("Ekim 2026")}</span>
            </div>
          </div>
        </div>
        <div className={a.progress}>
          {loaded ? (
            <>
              <b>{checked} / {TOTALS.medicines} {t("ilaç kontrol edildi")} · {percent}</b>
              <span className={a.track} data-live={(running && !done) || undefined}><i style={{ width: `${progress * 100}%` }} /></span>
            </>
          ) : <span className={a.muted}>{t("Reçeteleri Medula'dan aktarınca analiz durumu burada görünür.")}</span>}
        </div>
        {loaded && (
          <span className={a.primary} data-enter={entering || undefined} data-state={done ? "done" : running ? "busy" : undefined} {...ui.target("start")}>
            {done ? <CircleCheck size={16} /> : running ? <Spinner /> : <Sparkles size={16} />}
            {t(done ? "Analizler tamamlandı" : running ? "Analiz sürüyor" : "Toplu Analizi Başlat")}
          </span>
        )}
      </div>
      <div className={a.pills}>
        {pills.map(([v, label, n, Icon]) => <span key={v} data-v={v}><Icon size={14} /> {t(label)} <b>{n}</b></span>)}
      </div>
      <div className={`${a.card} ${a.table}`}>
        <div className={`${a.row} ${a.head}`}>
          <span className={a.colIcon} /><span>{t("Reçete No")}</span><span className={a.colPatient}>{t("Hasta")}</span><span className={a.colDate}>{t("Reçete Tarihi")}</span>
          <span>{t("İlaç Sayısı")}</span><span>{t("Durum")}</span><span className={a.colDate2}>{t("Kontrol Tarihi")}</span>
        </div>
        {loaded ? ROWS.map((row, i) => {
          const at = settlesAt(i);
          const { "data-hover": hover } = ui.target(`row${i}`);
          return <Row key={row[0]} index={i} target={`row${i}`} hover={hover} enter={entering} fresh={running} selected={selected === i}
            state={progress >= at ? "done" : running && progress >= at - 0.14 ? "busy" : "idle"} />;
        }) : (
          <div className={a.empty}>
            <b>{t(period ? "A Grubu Aralık 2026 dönemi için reçete bulunamadı" : "Fatura türünü ve dönemi seçin")}</b>
            {period && <span className={a.import} {...ui.target("import")}><RefreshCw size={15} /> {t("Reçeteleri Medula'dan İçe Aktar")}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

// Aktarılan reçetenin kimlik alanları: okunan değer ve bilgisayardan çıkan hâli. Baş harfler listedeki ilk satırla (ROWS) aynıdır.
const IDENTITY = [["Hasta", "AYŞE YILMAZ", "A*** Y***"], ["T.C. Kimlik No", "123•••", "••••••"], ["Doktor", "ÖRNEK HEKİM", "••••••"]];

/** @param hidden kaç kimlik alanı gizlendi (sırayla) */
export function ImportDialog({ open, count, hidden }) {
  const t = useT();
  const done = count >= TOTALS.prescriptions;
  return (
    <div className={a.modal} data-open={open || undefined}>
      {done ? <span className={a.bigCheck}><Check size={26} strokeWidth={3} className={a.draw} /></span> : <Spinner large />}
      <h4>{t("Aralık 2026")} · {t(done ? "Aktarım tamamlandı" : "A Grubu reçeteleri aktarılıyor")}</h4>
      <span className={a.track} data-live={!done || undefined}><i style={{ width: `${(count / TOTALS.prescriptions) * 100}%` }} /></span>
      <span className={a.counter}>{t("Reçeteler okunuyor")} · {count} / {TOTALS.prescriptions}</span>
      <div className={a.identity} data-done={hidden >= IDENTITY.length || undefined}>
        <b><ShieldCheck size={16} /> {t(hidden >= IDENTITY.length ? "Kimlik bilgileri bu bilgisayarda gizlendi" : "Kimlik bilgileri gizleniyor")}</b>
        {IDENTITY.map(([label, value, shown], i) => (
          <span key={label}><small>{t(label)}</small><b className={a.secret} data-on={i < hidden || undefined}><s>{t(value)}</s><u>{shown}</u></b></span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Sağdan açılan paneller */

function Drawer({ open, children }) {
  return <div className={a.drawer} data-open={open || undefined}>{children}</div>;
}

export function BulkDrawer({ ui, open, progress }) {
  const t = useT();
  const done = progress >= 1;
  const analyzed = Math.round(TOTALS.reported * progress);
  const ok = Math.round(TOTALS.ok * progress);
  const warn = Math.round(TOTALS.warn * progress);
  const flagged = FLAGGED.filter(([at]) => progress >= at).reverse();
  // Üç ilaç aynı anda analiz edilir; biri bitince sıradaki onun yerini alır.
  const current = Math.floor(progress * 40);
  return (
    <Drawer open={open}>
      <header className={a.drawerHead}>
        <Emblem size={30} />
        <div><h4 className={a.gradient}>{t(done ? "Toplu Analiz Tamamlandı" : "Toplu Analiz")}</h4><small>{t("RaporinAI Toplu Analiz Paneli")}</small></div>
        <span className={a.close} {...ui.target("bulkClose")}><X size={16} /></span>
      </header>
      <div className={a.drawerBody}>
        <div className={a.box} data-done={done || undefined}>
          <div className={a.boxHead}>
            {done ? <CircleCheck size={18} className={`${a.green} ${a.draw}`} /> : <Spinner />}
            <b>{t(done ? "Analiz tamamlandı" : "Analiz sürüyor")}</b>
            <span className={a.green}>{analyzed} / {TOTALS.reported} · {t.pct[0]}{Math.round(progress * 100)}{t.pct[1]}</span>
          </div>
          <span className={`${a.track} ${a.trackGreen}`} data-live={!done || undefined}><i style={{ width: `${progress * 100}%` }} /></span>
          <div className={a.stats}>
            <span data-v="ok"><b>{ok}</b>{t("Uygun")}</span><span data-v="warn"><b>{warn}</b>{t("Dikkat")}</span><span data-v="bad"><b>{analyzed - ok - warn}</b>{t("Uygun değil")}</span>
          </div>
        </div>
        <div className={`${a.box} ${a.now}`} data-closed={done || undefined}>
          <b className={a.boxTitle}>{t("Şu an analiz ediliyor")}</b>
          {[0, 1, 2].map((slot) => {
            const n = Math.floor((current + slot) / 3) * 3 + (2 - slot);
            return (
              <div key={slot} className={a.item}>
                <span key={n} className={a.swap}><b>{MEDICINES[n % MEDICINES.length]}</b><small>{t("Reçete")} ORNEK{String(13 + n).padStart(2, "0")}</small></span>
                <Spinner />
              </div>
            );
          })}
        </div>
        <div className={a.box}>
          <b className={a.boxTitle}>{t("İncelenmesi gerekenler")} ({analyzed - ok})</b>
          {flagged.map(([at, name, no, verdict]) => (
            <div key={at} className={`${a.item} ${a.grow}`}><span><b>{name}</b><small>{t("Reçete")} {no}</small></span><Badge verdict={verdict} /></div>
          ))}
        </div>
      </div>
    </Drawer>
  );
}

const PRESCRIPTION = [
  ["PLAVIX 75 MG 28 FILM TABLET", "bad", "Raporda koroner anjiyografi (KAG) tarihi yok."],
  ["ATOR 40 MG 30 FILM TABLET", "warn", "Raporda LDL değeri yazmıyor; kontrol edin."],
  ["GLIFOR 1000 MG 100 FILM TABLET", "ok"],
  ["PAROL 500 MG 20 TABLET", "ok"],
];

/** Reçete paneli ve içinden açılan rapor sonucu aynı çekmecede yer değiştirir. */
export function PrescriptionDrawer({ ui, open, result, ...resultProps }) {
  const t = useT();
  return (
    <Drawer open={open}>
      <div className={a.views} data-view={result ? 1 : 0}>
        <div className={a.view}>
          <header className={a.drawerHead}>
            <div><small>{t("Reçete")}</small> <h4>ORNEK02</h4></div>
            <span className={a.pager}>2 / 15</span><span className={a.close}><X size={16} /></span>
          </header>
          <div className={a.drawerBody}>
            <div className={a.box}>
              <div className={a.boxHead}><b>4 {t("ilaç")}</b><small>3 {t("raporlu")} · 1 {t("raporsuz")}</small></div>
              <div className={a.segments}>{PRESCRIPTION.map(([name, v]) => <i key={name} data-v={v} />)}</div>
            </div>
            {PRESCRIPTION.map(([name, verdict, reason], i) => (
              <div key={name} className={`${a.box} ${a.medicine}`} data-v={verdict}>
                <div className={a.boxHead}><Dot verdict={verdict} /><b>{name}</b><Badge verdict={verdict} /></div>
                {reason && <p className={a.reason} data-v={verdict}>{t(reason)}</p>}
                {reason && (
                  <div className={a.actions}>
                    <span {...(i === 0 ? ui.target("detail") : {})}><FileSearch size={14} /> {t("Analiz Detayı")}</span>
                    <span><RefreshCw size={13} /> {t("Yeniden Analiz")}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className={a.view}><ResultView ui={ui} back {...resultProps} /></div>
      </div>
    </Drawer>
  );
}

export function PdfResultDrawer({ ui, open, ...props }) {
  return <Drawer open={open}><div className={a.view}><ResultView ui={ui} {...props} /></div></Drawer>;
}

const CRITERIA = [
  ["ok", "Rapor süresi: Rapor 12.03.2027 tarihine kadar geçerli."],
  ["bad", "KAG tarihi: Raporda koroner anjiyografi tarihi yok; stent sonrası klopidogrel için raporda belirtilmelidir."],
  ["ok", "Raporu düzenleyen: Rapor kardiyoloji uzmanınca düzenlenmiş."],
  ["ok", "Raporda koroner stent uygulandığı yazıyor."],
];

/** @param shown sırayla beliren kriter sayısı */
function ResultView({ ui, back, shown = 4, scroll, sutOpen }) {
  const t = useT();
  const met = CRITERIA.slice(0, Math.max(0, shown)).filter(([v]) => v === "ok").length;
  return (
    <>
      <header className={a.drawerHead}>
        <Emblem size={30} />
        <div><h4 className={a.gradient}>{t("Akıllı Rapor Analizi")}</h4><small>{back ? `${t("Reçete")} ORNEK02 · ` : ""}{t("Rapor")} 12.03.2026</small></div>
        <span className={a.close}><X size={16} /></span>
      </header>
      <ScrollPane to={scroll}>
        <div className={a.result}>
          <div className={a.verdict}><CircleX size={20} /> {t("UYGUN DEĞİL")}</div>
          <b className={a.center}>PLAVIX 75 MG 28 FILM TABLET</b>
          <h5>{t("KONTROL ÖZETİ")}</h5>
          <p className={a.summary}>{t("Tanı ve uzman hekim koşulları sağlanıyor. Raporda koroner anjiyografi (KAG) tarihi yok.")}</p>
          <h5 data-s="criteria">{t("RAPOR KRİTERLERİ")} <span data-v="bad">{met} / 4 {t("sağlandı")}</span></h5>
          <div className={a.criteria}>
            {CRITERIA.map(([v, text], i) => (
              <div key={text} data-v={v} data-shown={i < shown || undefined}>
                {v === "ok" ? <CircleCheck size={16} /> : <CircleX size={16} />}
                <span>
                  {t(text)}
                  {v === "bad" && <em data-open={sutOpen || undefined}><q>{t("SUT 4.2.15.A: Stent sonrası klopidogrel için KAG tarihi raporda belirtilmelidir.")}</q></em>}
                </span>
                {i > 0 && <a {...(v === "bad" ? ui.target("sut") : {})} data-open={(v === "bad" && sutOpen) || undefined}>SUT <ChevronRight size={12} /></a>}
              </div>
            ))}
          </div>
          <h5 data-s="dose">{t("REÇETE / RAPOR DOZU")} <span data-v="ok">{t("Doz uygun")}</span></h5>
          <div className={a.dose}>
            <CircleCheck size={16} />
            <span><b>{t("Doz uygun.")}</b><i>{t("Bu reçete")}<b>{t("günde 1 adet (1 kutu)")}</b></i><i>{t("Rapor")}<b>{t("günde 1 adet")}</b></i></span>
          </div>
        </div>
      </ScrollPane>
    </>
  );
}

/* ------------------------------------------------------------------ PDF Rapor */

const REPORT = [["T.C. Kimlik No", "123•••", true], ["Adı / Soyadı", "ÖRNEK HASTA", true], ["Rapor Numarası", "000000", true], ["Rapor Tarihi", "12/03/2026"], ["Düzenleme Türü", "Uzman Hekim Raporu"], ["Tanı", "I25.1 Aterosklerotik kalp hastalığı"]];

export function PdfPage({ ui, query, suggest, picked, upload, checking }) {
  const t = useT();
  return (
    <div className={`${a.page} ${a.pdfPage}`}>
      <h4 className={a.pageTitle}>{t("PDF Rapor Kontrolü")}</h4>
      <div className={a.step}><i>1</i><b>{t("İlaç Seçimi")}</b></div>
      <div className={a.searchRow}>
        <span className={a.search} data-focus={suggest || undefined} {...ui.target("search")}>
          <Search size={16} />{query ? <span>{query}<u /></span> : <span className={a.muted}>{t("İlaç adı veya barkod ile arama yapın...")}</span>}
        </span>
        {picked && <span className={a.chip}><Check size={14} strokeWidth={3} /> PLAVIX 75 MG</span>}
        <div className={a.menu} data-open={suggest || undefined}><span {...ui.target("suggestion")}><b>PLAVIX</b> 75 MG 28 FILM TABLET</span><span><b>PLAVIX</b> 75 MG 90 FILM TABLET</span></div>
      </div>
      <div className={a.step}><i>2</i><b>{t("Rapor Yükleme")}</b></div>
      <div className={a.drop} data-filled={upload > 0 || undefined}>
        {upload > 0 ? (
          <div className={a.file}><FileText size={26} /><span><b>rapor.pdf</b><span className={`${a.track} ${a.trackGreen}`}><i style={{ width: `${upload * 100}%` }} /></span></span>{upload >= 1 ? <CircleCheck size={20} className={`${a.green} ${a.draw}`} /> : <Spinner />}</div>
        ) : (
          <><span className={a.pick} {...ui.target("pick")}><FileText size={16} /> {t("PDF Rapor Seç")}</span><small>{t("veya dosyayı buraya sürükleyin")}</small></>
        )}
      </div>
      <span className={a.import} data-off={upload < 1 || undefined} {...ui.target("check")}>{checking ? <Spinner /> : <FileSearch size={16} />} {t(checking ? "Rapor analiz ediliyor" : "Raporu Kontrol Et")}</span>
    </div>
  );
}

/** Rapor önizlemesi: kişisel alanlar sırayla maskelenir. */
export function MaskDialog({ ui, open, masked }) {
  const t = useT();
  const personal = REPORT.filter((field) => field[2]).length;
  return (
    <div className={`${a.modal} ${a.preview}`} data-open={open || undefined}>
      <header><b>{t("Rapor Önizleme")}</b><small>{t(masked >= personal ? "Kişisel veriler maskelendi" : "Kişisel veriler maskeleniyor")}</small></header>
      <div className={a.fields}>
        {REPORT.map(([label, value, secret], i) => (
          <span key={label}><small>{t(label)}</small>{secret ? <b className={a.secret} data-on={i < masked || undefined}><s>{value}</s><u>••••••</u></b> : <b>{t(value)}</b>}</span>
        ))}
      </div>
      <span className={a.pick} {...ui.target("confirm")}>{t("Tamam")}</span>
    </div>
  );
}

/* ------------------------------------------------------------------ Canlı Takip */

const FORM_MEDICINES = PRESCRIPTION.map(([name]) => name);

/** Eczacının kendi programı (kurgusal, sade bir pencere). */
export function PharmacyWindow({ ui, size, number, patient, lines, saved }) {
  const t = useT();
  return (
    <div className={a.window}>
      <div className={a.windowBar}><i /><i /><i /><span>{t("Eczane programı ya da Medula")}</span></div>
      <div className={a.form}>
        <span><small>{t("Reçete No")}</small><b>{number}{lines === 0 && <u />}</b></span>
        <span><small>{t("Hasta")}</small><b>{patient}</b></span>
        {size !== "sm" && <span><small>{t("Reçete Tarihi")}</small><b>24/12/2026</b></span>}
      </div>
      <div className={a.lines}>
        {FORM_MEDICINES.map((name, i) => <span key={name} data-shown={i < lines || undefined}><small>{i + 1}</small><b>{name}</b><small>1 {t("kutu")}</small></span>)}
      </div>
      <footer>
        <span className={a.saved} data-shown={saved || undefined}><CircleCheck size={16} /> {t("Reçete kaydedildi")}</span>
        <span className={a.save} {...ui.target("save")}>{t("Kaydet")}</span>
      </footer>
    </div>
  );
}

const WATCHED = [
  ["ORNEK06", "A*** Y***", "14:32", "ok"], ["ORNEK05", "M*** K***", "14:25", "bad"], ["ORNEK04", "S*** D***", "14:18", "ok"],
  ["ORNEK03", "H*** A***", "14:02", "warn"], ["ORNEK02", "R*** T***", "13:51", "ok"], ["ORNEK01", "E*** B***", "13:40", "ok"],
];

/** @param view "list" | "prescription" | "medicine" | null; `checking`: listenin başındaki reçete kontrol ediliyor. */
export function LiveWatch({ ui, status = "ok", pill, alert, view, checking, scroll }) {
  const t = useT();
  const index = { list: 0, prescription: 1, medicine: 2 }[view] ?? 1;
  return (
    <>
      <span className={a.bubble} data-v={status} {...ui.target("bubble")}><Emblem size={30} />{status === "bad" && <i>1</i>}</span>
      <span className={a.watchPill} data-open={pill || undefined}><Spinner /> <b>ORNEK05</b> {t("kontrol ediliyor")}</span>

      <div className={a.alert} data-open={alert || undefined}>
        <div className={a.alertHead}><TriangleAlert size={24} /><span><b>{t("UYGUN DEĞİL")}</b><small>{t("Bir ilaç SUT şartlarını sağlamıyor. Reçeteyi kontrol edin.")}</small></span></div>
        <small className={a.alertMeta}><b>ORNEK05</b> · M*** K*** · 14:25</small>
        <p><b>PLAVIX 75 MG 28 FILM TABLET</b>{t("Raporda koroner anjiyografi (KAG) tarihi yok; SUT 4.2.15.A gereği stent sonrası klopidogrel için KAG tarihi raporda belirtilmelidir.")}</p>
        <span className={a.teal} {...ui.target("alertDetail")}>{t("Detayı gör")}</span>
      </div>

      <div className={a.watch} data-open={view ? true : undefined}>
        <header><span className={a.watchLogo}><Emblem size={24} /></span><div><b>{t("Canlı takip")}</b><small className={a.on}>{t("Takipte")}</small></div><Settings size={16} /><X size={16} /></header>
        <div className={a.views} data-view={index}>
          <div className={a.view}>
            <div className={a.watchTabs}><span>{t("Tümü")} 6</span><span>{t("Uygun")} {checking ? 3 : 4}</span><span data-v="bad">{t("Uygun değil")} 1</span><span data-v="warn">{t("Dikkat")} 1</span></div>
            {WATCHED.map(([no, patient, time, verdict], i) => {
              const busy = i === 0 && checking;
              return (
                <div key={no} className={a.watchRow} data-v={busy ? undefined : verdict} {...ui.target(`watch${i}`)}>
                  {busy ? <span className={a.dot}><Spinner /></span> : <Dot verdict={verdict} />}
                  <span><b>{no}</b><small>{patient} · <em>{t(busy ? "Kontrol ediliyor" : VERDICT[verdict])}</em></small></span><small>{time}</small><ChevronRight size={14} />
                </div>
              );
            })}
          </div>
          <div className={a.view}>
            <div className={a.watchTitle}><ArrowLeft size={16} /><span><b>ORNEK05 <Copy size={12} /></b><small>M*** K*** · {t("A Grubu")} · 14:25</small></span></div>
            {PRESCRIPTION.map(([name, verdict], i) => (
              <div key={name} className={a.watchMedicine} data-v={verdict} {...ui.target(`medicine${i}`)}><small>{i + 1}</small><b>{name}</b><Badge verdict={verdict} /></div>
            ))}
          </div>
          <div className={a.view}>
            <div className={a.watchTitle}><ArrowLeft size={16} /><span><b>PLAVIX 75 MG 28 FILM TABLET</b><small>{t("Reçete")} ORNEK05 · M*** K***</small></span></div>
            <ScrollPane to={scroll}>
              <div className={a.watchResult}>
                <div className={a.verdict}><CircleX size={18} /> {t("Uygun değil")}</div>
                <h5>{t("RAPOR KRİTERLERİ")} <span>2 / 3</span></h5>
                <div className={a.criteria}>
                  {[["bad", "Raporda koroner anjiyografi tarihi yok."], ["ok", "Rapor kardiyoloji uzmanınca düzenlenmiş."], ["ok", "Raporda koroner stent uygulandığı yazıyor."]].map(([v, text]) => (
                    <div key={text} data-v={v} data-shown>{v === "ok" ? <CircleCheck size={16} /> : <CircleX size={16} />}<span>{t(text)}</span></div>
                  ))}
                </div>
                <h5 data-s="dose">{t("REÇETE / RAPOR DOZU")} <span data-v="ok">{t("Doz uygun")}</span></h5>
                <div className={a.dose}><CircleCheck size={16} /><span><i>{t("Bu reçete")}<b>{t("günde 1 adet (1 kutu)")}</b></i><i>{t("Rapor")}<b>{t("günde 1 adet")}</b></i></span></div>
              </div>
            </ScrollPane>
          </div>
        </div>
        <footer><SquareArrowOutUpRight size={14} /> {t("Raporin'de aç")}</footer>
      </div>
    </>
  );
}

