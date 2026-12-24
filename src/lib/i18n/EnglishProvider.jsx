"use client";
import { LanguageContext } from "./index";
import { translate } from "./en";

const PAGES = { "/": "/en", "/hakkimizda": "/en/about" };

const english = Object.assign(translate, {
  lang: "en",
  pct: ["", "%"],
  // Yalnızca ana sayfa ve Hakkımızda İngilizce; diğer bağlantılar Türkçe sayfaya gider.
  href: (path) => PAGES[path] ?? (path.startsWith("/#") ? `/en${path.slice(1)}` : path),
});

/** Yalnızca /en altında kullanılır; İngilizce sözlük Türkçe sayfalara yüklenmez. */
export default function EnglishProvider({ children }) {
  return <LanguageContext.Provider value={english}>{children}</LanguageContext.Provider>;
}
