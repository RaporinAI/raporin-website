"use client";

import { ClipboardCheck, Radar, Sparkles } from "lucide-react";
import {
  BulkDrawer, ImportDialog, LiveWatch, MaskDialog, PdfPage, PdfResultDrawer, PharmacyWindow, PrescriptionDrawer, PrescriptionList, Shell, TOTALS,
} from "./AppScreens";
import { ConnectPage, MedulaPage } from "./ConnectScreens";
import a from "./app.module.css";

// Ana sayfadaki canlandırmaların akışı: hangi saniyede ne olur. Ekranların kendisi AppScreens.jsx'te, saat ve imleç Player.jsx'te.
// cursor: [varış sn, hedef (data-t adı ya da [x, y] oranı), basma sn]. Basılan düğmenin etkisi hemen ardından başlar.
// Bir sahnenin son hâli sıradakinin ilk hâlidir; böylece dönem kontrolü tek parça bir kullanım gibi akar.

const typed = (text, ui, from, speed = 14) => text.slice(0, Math.max(0, Math.floor((ui.time - from) * speed)));

/* ================================================================== Toplu dönem kontrolü */

export const periodImport = {
  id: "aktarim",
  title: "Dönemi Medula'dan aktarın",
  desc: "Fatura türünü (A, B veya C Grubu) ve dönemi seçip \"Medula'dan Aktar\" deyin. Dönemin bütün reçeteleri raporlarıyla birlikte gelir; hasta ve doktorun kimlik bilgileri bilgisayarınızda gizlenir.",
  duration: 16400,
  // Fatura türü menüsünde A, B ve C'nin üstünden geçilir; sonraki sahneler A Grubu verisiyle sürer.
  cursor: [[1, "group", 1.2], [2, "groupA"], [2.55, "groupB"], [3.1, "groupC"], [4, "groupA", 4.25], [5.1, "period", 5.3], [6.1, "december", 6.35], [7.3, "import", 7.55], [8.6, [0.7, 0.88]], [15.7, "start"]],
  Content: function ImportScene({ ui, size }) {
    const open = ui.between(7.75, 13.7);
    return (
      <Shell page="Reçete Kontrol" size={size} dim={open && "modal"} overlay={<ImportDialog open={open} count={Math.round(TOTALS.prescriptions * ui.ramp(8.1, 12.3))} hidden={Math.floor((ui.time - 8.5) / 0.8)} />}>
        <PrescriptionList ui={ui} size={size} group={ui.after(4.4)} groupOpen={ui.between(1.3, 4.4)}
          periodOpen={ui.between(5.4, 6.45)} period={ui.after(13.6) ? "loaded" : ui.after(6.45) ? "empty" : null} entering />
      </Shell>
    );
  },
};

export const periodAnalyze = {
  id: "analiz",
  title: "Tek tıkla toplu analiz",
  desc: "Dönemin bütün reçeteleri, raporlu ve raporsuz ilaçlarıyla güncel SUT'a göre analiz edilir. Analiz arka planda sürer; her reçete Uygun, Dikkat ya da Uygun değil olarak işaretlenir.",
  duration: 11200,
  start: "start",
  cursor: [[0.8, "start", 1], [2.4, [0.42, 0.82]], [8.6, "bulkClose", 8.9], [10.6, "row1"]],
  Content: function AnalyzeScene({ ui, size }) {
    const progress = ui.ramp(1.6, 7.6);
    const open = ui.between(1.15, 9.05);
    return (
      <Shell page="Reçete Kontrol" size={size} dim={open && "panel"} overlay={<BulkDrawer ui={ui} open={open} progress={progress} />}>
        <PrescriptionList ui={ui} size={size} period="loaded" progress={progress} running={ui.after(1.15)} />
      </Shell>
    );
  },
};

export const periodResult = {
  id: "sonuc",
  title: "Gerekçeyi ve dozu görün",
  desc: "Reçeteye basın: hangi SUT kriterinin karşılanıp karşılanmadığını ve reçete dozunun rapordaki dozu aşıp aşmadığını gerekçesiyle görün.",
  duration: 12400,
  start: "row1",
  cursor: [[0.8, "row1", 1], [2.7, "detail", 3], [6.3, "sut", 6.6], [9, [0.4, 0.8]]],
  Content: function ResultScene({ ui, size }) {
    const open = ui.after(1.15);
    return (
      <Shell page="Reçete Kontrol" size={size} dim={open && "panel"}
        overlay={<PrescriptionDrawer ui={ui} open={open} result={ui.after(3.15)} shown={Math.floor((ui.time - 3.5) / 0.4)} sutOpen={ui.after(6.7)}
          scroll={ui.after(9) ? "dose" : ui.after(4.2) ? "criteria" : null} />}>
        <PrescriptionList ui={ui} size={size} period="loaded" progress={1} selected={open ? 1 : undefined} />
      </Shell>
    );
  },
};

/* ================================================================== Canlı takip */

export const liveSave = {
  id: "canli-kaydet",
  title: "Reçeteyi her zamanki gibi kaydedin",
  desc: "Reçeteyi eczane programınızdan ya da Medula'dan kaydedin. RaporinAI kaydı arka planda yakalar ve analiz eder; sorun varsa ekranın kenarında kart açılır.",
  duration: 11200,
  start: [0.3, 0.6],
  cursor: [[3.3, "save", 3.6], [5, [0.5, 0.8]], [8.2, "alertDetail", 8.5], [10.2, "medicine0"]],
  Content: function SaveScene({ ui, size }) {
    return (
      <div className={a.desktop}>
        <PharmacyWindow ui={ui} size={size} number={typed("ORNEK05", ui, 0.4)} patient={typed("M*** K***", ui, 1)} lines={Math.max(0, Math.floor((ui.time - 1.3) / 0.35))} saved={ui.after(3.75)} />
        <LiveWatch ui={ui} status={ui.after(6) ? "bad" : ui.after(4.2) ? "busy" : "ok"} pill={ui.between(4.2, 6)} alert={ui.between(6.1, 8.65)} view={ui.after(8.75) ? "prescription" : null} />
      </div>
    );
  },
};

export const livePanel = {
  id: "canli-panel",
  title: "Sonucu kayan pencerede görün",
  desc: "Günün reçeteleri sonuçlarıyla listelenir. Reçeteye basın, ilaçlarını görün; ilaca basın, SUT kriterlerini ve dozu görün.",
  duration: 10800,
  cursor: [[0.9, "bubble", 1.1], [3.6, "watch1", 3.9], [5.5, "medicine0", 5.8], [7, [0.35, 0.8]]],
  Content: function PanelScene({ ui, size }) {
    return (
      <div className={a.desktop}>
        <PharmacyWindow ui={ui} size={size} number="ORNEK06" patient="A*** Y***" lines={3} saved />
        <LiveWatch ui={ui} view={ui.after(5.95) ? "medicine" : ui.after(4.05) ? "prescription" : ui.after(1.25) ? "list" : null} checking={!ui.after(2.6)} scroll={ui.after(8.4) ? "dose" : null} />
      </div>
    );
  },
};

/* ================================================================== PDF */

export const pdfCheck = {
  id: "pdf",
  title: "PDF raporu yükleyin",
  desc: "Medula'dan indirdiğiniz PDF raporu ve ilacı seçin. Kişisel bilgiler bilgisayarınızda maskelenir; rapor güncel SUT'a göre kriter kriter analiz edilir.",
  duration: 16400,
  start: [0.7, 0.8],
  cursor: [[0.8, "search", 1], [2.5, "suggestion", 2.8], [4, "pick", 4.3], [8.9, "confirm", 9.2], [10.3, "check", 10.6], [11.8, [0.35, 0.85]]],
  Content: function PdfScene({ ui, size }) {
    const preview = ui.between(5.6, 9.35);
    const result = ui.after(12);
    return (
      <Shell page="PDF Rapor" size={size} dim={preview ? "modal" : result && "panel"}
        overlay={(
          <>
            <MaskDialog ui={ui} open={preview} masked={Math.floor((ui.time - 5.9) / 0.6)} />
            <PdfResultDrawer ui={ui} open={result} shown={Math.floor((ui.time - 12.3) / 0.4)} scroll={ui.after(13) ? "criteria" : null} />
          </>
        )}>
        <PdfPage ui={ui} query={ui.after(2.95) ? "" : typed("PLAV", ui, 1.1, 7)} suggest={ui.between(1.5, 2.95)} picked={ui.after(2.95)} upload={ui.ramp(4.45, 5.4)} checking={ui.between(10.75, 12)} />
      </Shell>
    );
  },
};

/* ================================================================== Raporin Connect */

export const connectCode = {
  id: "connect-kod",
  title: "Eczanede kodu alın",
  desc: "Eczanede açık kalacak bilgisayarda Raporin Connect'e girip \"Kod al\" deyin. Kurulum bir kez yapılır, kod 24 saat geçerlidir.",
  duration: 8600,
  start: [0.7, 0.85],
  cursor: [[1.5, "getCode", 1.8], [3, [0.86, 0.52]], [6, "keep"]],
  Content: function CodeScene({ ui, size }) {
    return <Shell page="Raporin Connect" size={size}><ConnectPage ui={ui} view={ui.after(1.95) ? "code" : "start"} /></Shell>;
  },
};

export const connectOpen = {
  id: "connect-medula",
  title: "Dışarıda Medula'yı açın",
  desc: "Yanınızdaki bilgisayarda kodu yazıp \"Bağlan\" deyin. Sonra evden, kafeden ya da tatilden Medula'yı açmanız yeterli.",
  duration: 12400,
  start: [0.75, 0.85],
  cursor: [[1, "code", 1.2], [2.3, [0.66, 0.78]], [4.4, "connect", 4.7], [8, "openMedula", 8.3], [10, [0.55, 0.8]]],
  Content: function OpenScene({ ui, size }) {
    const medula = ui.after(8.5);
    return (
      <Shell page={medula ? "Medula" : "Raporin Connect"} size={size}>
        {medula ? <MedulaPage /> : <ConnectPage ui={ui} view={ui.after(5.9) ? "live" : "enter"} typed={Math.min(8, Math.max(0, Math.floor((ui.time - 1.5) * 3.5)))} busy={ui.after(4.85)} />}
      </Shell>
    );
  },
};

/* ================================================================== Üst bölümdeki dizüstü */

export const HERO_SCENES = [
  {
    ...periodAnalyze,
    Icon: Sparkles,
    label: "Toplu analiz",
    tagline: "Dönemin bütün reçeteleri tek tıkla",
    heading: "A, B ve C grubu tüm reçeteler, raporlu ve raporsuz ilaçlarıyla tek tıkla SUT’a göre analiz edilir",
    text: "Her reçete Uygun, Dikkat veya Uygun değil olarak işaretlenir.",
  },
  {
    ...periodResult,
    Icon: ClipboardCheck,
    label: "Gerekçeli sonuç",
    tagline: "Uygun olmayan reçetenin nedeni",
    heading: "Kesinti riski faturalandırmadan önce, gerekçesiyle yakalanır",
    text: "PLAVIX 75 MG raporunda koroner anjiyografi (KAG) tarihi yok; stent sonrası klopidogrel için raporda belirtilmelidir.",
  },
  {
    ...liveSave,
    Icon: Radar,
    label: "Canlı takip",
    tagline: "Reçeteyi kaydettiğiniz an kontrol",
    heading: "Reçeteyi kaydettiğiniz an kontrol edilir",
    text: "Sorun varsa ekranın kenarında uyarı kartı açılır.",
  },
];
