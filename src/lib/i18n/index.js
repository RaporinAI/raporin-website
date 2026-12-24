"use client";
import { createContext, useContext } from "react";

// Metinler bileşenlerde Türkçe yazılır: t("Ücretsiz başla"). Türkçe sayfalarda t metni olduğu gibi döndürür;
// /en altında EnglishProvider aynı bileşenlere İngilizce karşılığını verir. Böylece iki dilin yapısı hep aynı kalır.
export const turkish = Object.assign((text) => text, {
  lang: "tr",
  // Yüzde işareti Türkçede sayının önünde: `{t.pct[0]}{sayı}{t.pct[1]}`
  pct: ["%", ""],
  href: (path) => path,
});

export const LanguageContext = createContext(turkish);

export const useT = () => useContext(LanguageContext);
