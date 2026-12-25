"use client";

import { Fragment } from "react";
import { Circle, ClipboardPlus, Globe, HousePlus, KeyRound, Laptop, Link, Lock, Power } from "lucide-react";
import { useT } from "../../lib/i18n";
import { Spinner } from "./AppScreens";
import a from "./app.module.css";

// Uygulamanın Raporin Connect ekranı (2.9.0). Metinler masaüstündeki ConnectView ile aynıdır, kod uydurma örnektir.
const CODE = "48201735";
const NODE_ICONS = [Laptop, HousePlus, ClipboardPlus];

// nodes: [ad, durum, görünüm]; "Bu bilgisayar" vurgulanır. links: noktalar arasındaki iki hat.
const VIEWS = {
  start: {
    pill: "Kurulum", title: "Dışarıdan erişimi açın", text: "Siz dışarıdayken Medula bu bilgisayar üzerinden açılır.",
    nodes: [["Dışarıdaki bilgisayar", "Eklenmedi", "ghost"], ["Bu bilgisayar", "Eczanede", "wait"], ["Medula", "", "ghost"]], links: ["none", "none"],
  },
  code: {
    pill: "Öbür bilgisayar bekleniyor", title: "Kodu öbür bilgisayara yazın", text: "Orada RaporinAI'ı açın, menüden Raporin Connect'e girin.",
    nodes: [["Öbür bilgisayar", "Kod bekleniyor", "wait"], ["Bu bilgisayar", "Bağlı", "live"], ["Medula", "", "live"]], links: ["wait", "open"],
  },
  enter: {
    pill: "Kurulum", title: "Eczanedeki kodu yazın", text: "Kod, eczanede açık kalacak bilgisayarda Raporin Connect ekranından alınır.",
    nodes: [["Bu bilgisayar", "Kod bekleniyor", "wait"], ["Eczane", "Bağlı", "live"], ["Medula", "", "live"]], links: ["wait", "open"],
  },
  live: {
    pill: "Bağlı", title: "Eczanenize bağlısınız", text: "Medula, eczaneniz üzerinden güvenle açılır.",
    nodes: [["Bu bilgisayar", "Bağlı", "live"], ["Eczane", "Bağlı", "live"], ["Medula", "", "live"]], links: ["open", "open"],
  },
};

const Digits = ({ count, focus }) => (
  <span className={a.digits}>
    {CODE.split("").map((digit, i) => <i key={i} data-on={i < count || undefined} data-focus={(focus && i === count) || undefined}>{i < count && digit}</i>)}
  </span>
);

/** Hangi bilgisayarda olunduğunu söyleyen etiket; uygulamada yoktur, iki adım karışmasın diye eklenir. */
const Where = ({ Icon, children }) => <span className={a.where}><Icon size={14} /> {children}</span>;

/**
 * @param view   VIEWS anahtarı
 * @param typed  yazılan hane sayısı (view "enter")
 * @param busy   "Bağlan"a basıldı, sonuç bekleniyor
 */
export function ConnectPage({ ui, view, typed = 0, busy }) {
  const t = useT();
  const { pill, title, text, nodes, links } = VIEWS[view];
  const pharmacy = view === "start" || view === "code";
  return (
    <div className={`${a.page} ${a.connectPage}`}>
      <div className={a.connectHead}>
        <h4 className={a.pageTitle}>Raporin Connect</h4>
        <Where Icon={pharmacy ? HousePlus : Laptop}>{t(pharmacy ? "Eczanedeki bilgisayar" : "Evdeki bilgisayar")}</Where>
      </div>
      <div className={a.connect} data-view={view}>
        <span className={a.connectPill}>{view === "live" ? <Circle size={9} fill="currentColor" /> : <Link size={12} />} {t(pill)}</span>
        <div className={a.map}>
          {nodes.map(([name, state, look], i) => {
            const Icon = NODE_ICONS[i];
            const self = name === "Bu bilgisayar";
            return (
              <Fragment key={i}>
                {i > 0 && <span className={a.wire} data-link={links[i - 1]}><i /></span>}
                <span className={a.node} data-look={look} data-self={self || undefined}>
                  <span><Icon size={self ? 30 : 25} strokeWidth={1.9} /></span>
                  <b>{t(name)}</b>
                  <small>{t(state)}</small>
                </span>
              </Fragment>
            );
          })}
        </div>
        <div key={view} className={a.connectBody}>
          <h4>{t(title)}</h4>
          <p>{t(text)}</p>
          {view === "start" && <span className={a.connectButton} {...ui.target("getCode")}><KeyRound size={15} /> {t("Kod al")}</span>}
          {view === "code" && <><Digits count={8} /><small>{t("24 saat geçerli. Şimdi yazmayacaksanız not alın, bir daha gösterilmez.")}</small></>}
          {view === "enter" && (
            <div className={a.enter}>
              <span {...ui.target("code")}><Digits count={typed} focus /></span>
              <span className={a.connectButton} {...ui.target("connect")}>{busy ? <Spinner /> : <Link size={15} />} {t(busy ? "Bağlanıyor…" : "Bağlan")}</span>
            </div>
          )}
          {view === "live" && <span className={a.connectButton} {...ui.target("openMedula")}><Globe size={15} /> {t("Medula'yı Aç")}</span>}
        </div>
      </div>
      {pharmacy && (
        <div className={`${a.card} ${a.keep}`} {...ui.target("keep")}>
          <span><Power size={18} /></span>
          <div><b>{t("Bu bilgisayar açık kalmalı")}</b><small>{t("RaporinAI'dan çıkış yapmayın. Pencereyi kapatabilirsiniz.")}</small></div>
        </div>
      )}
    </div>
  );
}

const MEDULA_ROWS = [["ORNEK01", "A*** Y***"], ["ORNEK02", "M*** K***"], ["ORNEK03", "S*** D***"], ["ORNEK04", "H*** A***"], ["ORNEK05", "R*** T***"], ["ORNEK06", "E*** Ç***"]];

/** Uygulama içi tarayıcıda açılan Medula (sayfanın kendisi değil, sade bir temsili). */
export function MedulaPage() {
  const t = useT();
  return (
    <div className={`${a.page} ${a.medula}`}>
      <div className={a.connectHead}>
        <span className={a.address}><Lock size={13} /> medeczane.sgk.gov.tr</span>
        <Where Icon={Laptop}>{t("Evdeki bilgisayar")}</Where>
      </div>
      <div className={`${a.card} ${a.table}`}>
        <h4>Medula</h4>
        <div className={`${a.medulaRow} ${a.head}`}><span>{t("Reçete No")}</span><span>{t("Hasta")}</span><span>{t("Reçete Tarihi")}</span></div>
        {MEDULA_ROWS.map(([no, patient]) => <div key={no} className={a.medulaRow}><b>{no}</b><span>{patient}</span><span>24/12/2026</span></div>)}
      </div>
    </div>
  );
}
