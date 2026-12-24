import Image from "next/image";
import Link from "next/link";

// Sabit maskot: Türkçe sitede olduğu gibi ana sayfada yok, Hakkımızda'da var (LayoutWrapper /en'de çizmez).
export default function AboutLayoutEN({ children }) {
  return (
    <>
      <div className="fixed right-4 lg:right-8 top-24 z-40 hidden lg:block">
        <Link href="/kayit" className="block cursor-pointer hover:scale-105 transition-transform duration-300">
          <div className="animate-float">
            <Image
              src="/raporin-mascot.png"
              alt="RaporinAI Mascot"
              width={112}
              height={112}
              className="w-28 h-28 drop-shadow-2xl"
              loading="lazy"
              sizes="112px"
            />
          </div>
        </Link>
      </div>
      {children}
    </>
  );
}
