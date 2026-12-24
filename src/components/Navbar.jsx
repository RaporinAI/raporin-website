"use client";
import { useT } from "../lib/i18n";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, UserRound, X } from "lucide-react";
import { useSessionFlag } from "../lib/auth/useSessionFlag";

const links = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/#ozellikler", label: "Özellikler" },
  { href: "/#fiyatlandirma", label: "Fiyatlandırma" },
  { href: "/referanslar", label: "Referanslar" },
  { href: "/blog", label: "Blog" },
  { href: "/#iletisim", label: "İletişim" },
];
const focusStyle = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700";
const downloadStyle = `min-h-12 items-center justify-center gap-2.5 rounded-xl border border-teal-600/10 bg-gradient-to-r from-[#008C87] to-[#00A58E] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-700/10 transition-colors hover:from-teal-800 hover:to-teal-700 ${focusStyle}`;

export default function Navbar() {
  const t = useT();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const loggedIn = useSessionFlag();

  const loginStyle = `min-h-12 items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-50 ${focusStyle}`;
  const primaryCta = loggedIn
    ? { href: "/hesabim", label: "Hesabım", icon: UserRound }
    : { href: "/kayit", label: "Ücretsiz başla", icon: ArrowRight };
  const PrimaryIcon = primaryCta.icon;

  return (
    <header className="fixed inset-x-0 top-0 z-50 font-sans">
    <nav aria-label={t("Ana menü")} className="border-b border-teal-100/60 bg-white/90 font-sans backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1536px] items-center justify-between gap-6 px-6 lg:px-10">
        <Link href={t.href("/")} aria-label={t("RaporinAI ana sayfa")} className={`shrink-0 rounded ${focusStyle}`}>
          <Image src="/logo.png" alt="RaporinAI" width={200} height={60} priority className="h-auto w-[174px] xl:w-[190px]" />
        </Link>
        <div className="hidden items-center gap-5 text-[13px] font-medium text-slate-600 xl:flex 2xl:gap-7">
          {links.map(({ href, label }) => (
            <Link key={href} href={t.href(href)} aria-current={pathname === t.href(href) ? "page" : undefined} className={`relative py-3 transition-colors hover:text-teal-700 ${focusStyle} ${pathname === t.href(href) ? "font-semibold text-teal-700 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-teal-500" : ""}`}>
              {t(label)}
            </Link>
          ))}
        </div>
        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          {!loggedIn && <Link href="/giris" className={`inline-flex ${loginStyle}`}>{t("Giriş yap")}</Link>}
          <Link href={primaryCta.href} className={`inline-flex ${downloadStyle}`}>{t(primaryCta.label)}<PrimaryIcon aria-hidden="true" size={18} /></Link>
        </div>
        <button type="button" aria-label={t(menuOpen ? "Menüyü kapat" : "Menüyü aç")} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)} className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-slate-700 hover:bg-teal-50 xl:hidden ${focusStyle}`}>
          {menuOpen ? <X aria-hidden="true" size={26} /> : <Menu aria-hidden="true" size={26} />}
        </button>
      </div>
      {menuOpen && (
        <div id="mobile-navigation" className="flex flex-col gap-1 overflow-y-auto border-t border-teal-100 bg-white px-6 py-4 shadow-xl shadow-teal-900/5 xl:hidden" style={{ maxHeight: "calc(100dvh - 80px)" }} onKeyDown={(event) => { if (event.key === "Escape") { setMenuOpen(false); document.querySelector('[aria-controls="mobile-navigation"]')?.focus(); } }}>
          {links.map(({ href, label }) => <Link key={href} href={t.href(href)} onClick={() => setMenuOpen(false)} className={`rounded-lg px-3 py-3 text-sm font-medium text-slate-600 hover:bg-teal-50 hover:text-teal-700 ${focusStyle}`}>{t(label)}</Link>)}
          <Link href={primaryCta.href} onClick={() => setMenuOpen(false)} className={`mt-2 inline-flex ${downloadStyle}`}>{t(primaryCta.label)}<PrimaryIcon aria-hidden="true" size={18} /></Link>
          {!loggedIn && <Link href="/giris" onClick={() => setMenuOpen(false)} className={`inline-flex ${loginStyle}`}>{t("Giriş yap")}</Link>}
        </div>
      )}
    </nav>
    </header>
  );
}
