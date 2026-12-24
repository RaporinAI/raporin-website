import Navbar from "../../components/Navbar";
import EnglishProvider from "../../lib/i18n/EnglishProvider";

export const metadata = {
  metadataBase: new URL('https://raporin.com'),
  title: {
    // `absolute`, kök layout'un "%s | RaporinAI" şablonunu devre dışı bırakır;
    // aksi hâlde başlık "... Pharmacies | RaporinAI" şeklinde markayı iki kez taşır.
    absolute: "RaporinAI | AI-Powered Prescription and Report Checks for Pharmacies",
    template: "%s | RaporinAI"
  },
  description:
    "AI-powered prescription and report checking program for pharmacies. Check all group A, B and C prescriptions, with and without reports, against SUT. Try it with free credits.",
  keywords: null, // kök layout'taki Türkçe anahtar kelimeler devralınmasın
  authors: [{ name: "RaporinAI" }],
  creator: "RaporinAI",
  publisher: "RaporinAI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://raporin.com/en",
    title: "RaporinAI | AI-Powered Prescription and Report Checks for Pharmacies",
    description:
    "AI-powered prescription and report checking program for pharmacies. Check all group A, B and C prescriptions, with and without reports, against SUT. Try it with free credits.",
    siteName: "RaporinAI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RaporinAI - AI-Powered Prescription and Report Checks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RaporinAI | AI-Powered Prescription and Report Checks for Pharmacies",
    description:
    "AI-powered prescription and report checking program for pharmacies. Check all group A, B and C prescriptions, with and without reports, against SUT. Try it with free credits.",
    images: ["/og-image.png"],
    creator: "@raporinai",
  },
  // Kullanıcılar yalnızca Türk: İngilizce sayfalar erişilebilir kalır ama HİÇBİR ZAMAN indekslenmez.
  // Bu ayar kaldırılmaz; scripts/check-geo.py denetler.
  // Alt sayfa (/en/about) bu ayarı devralır.
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://raporin.com/en',
  },
};

export default function EnLayout({ children }) {
  return (
    <div lang="en">
      <EnglishProvider>
        <Navbar />
        {children}
      </EnglishProvider>
    </div>
  );
}
