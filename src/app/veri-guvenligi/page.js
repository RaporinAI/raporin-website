import Link from "next/link";
import { ArrowRight, ChevronDown, FileCheck2, Lock, MapPin, MonitorCheck, ScanEye, ShieldCheck, Sparkles } from "lucide-react";
import Footer from "../../components/Footer";
import DataFlowPanel from "../../components/DataFlowPanel";
import FaqSchema from "../../components/FaqSchema";
import { DATA_SECURITY_UPDATED_AT, dataFlow, SITE_URL } from "../../lib/productFacts";

// Veri güvenliği sayfası: Medula'dan aktarımda hangi bilgi eczanenin bilgisayarında kalır, hangisi sunucuya gider.
// Listeler productFacts.dataFlow'dan gelir. Buraya yalnızca teknik karşılığı olan cümle yazılır.

const PAGE_URL = `${SITE_URL}/veri-guvenligi`;
const NOTICE_URL = "/kvkk/eczaneler-icin-aydinlatma-metni";
const title = "KVKK ve Veri Güvenliği: Hasta Bilgileri Nasıl Korunur?";
const description =
  "RaporinAI reçeteleri Medula'dan aktarırken hasta ve doktorun kimlik bilgilerini eczanenin bilgisayarında ayıklar. Hangi bilgi bilgisayarınızda kalır, analiz hangi bilgilerle yapılır?";

export const metadata = {
  title: { absolute: `${title} | RaporinAI` },
  description,
  alternates: { canonical: PAGE_URL, languages: {} },
  openGraph: { title, description, url: PAGE_URL, siteName: "RaporinAI", locale: "tr_TR", type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

const STEPS = [
  { Icon: ScanEye, title: "Medula'dan okunur", body: "Medula'ya uygulamanın içindeki tarayıcıdan kendi bilgilerinizle girersiniz. Reçete ve raporlar sizin bilgisayarınızda okunur." },
  { Icon: MonitorCheck, title: "Bilgisayarınızda ayıklanır", body: "Hastanın adı ve TC kimlik numarası ile doktorun adı gönderilecek bilgilere eklenmez. Hasta adından yalnızca baş harfler kalır." },
  { Icon: Sparkles, title: "Kalan bilgiler analiz edilir", body: "Tanı, ilaç, doz ve rapor bilgileri güncel SUT kurallarına göre kontrol edilir; sonuç gerekçesiyle ekranınıza gelir." },
];

const FAQS = [
  {
    category: "Veri güvenliği",
    questions: [
      { q: "RaporinAI KVKK'ya uygun mu?", a: "Evet. RaporinAI kişisel verileri 6698 sayılı KVKK kapsamında, yalnızca hizmetin gerektirdiği ölçüde işler. Reçeteler Medula'dan aktarılırken hastanın TC kimlik numarası ve tam adı ile doktorun adı eczanenin bilgisayarında ayıklanır, sunuculara gönderilmez." },
      { q: "Hasta bilgileri RaporinAI'de güvende mi?", a: "Evet. Hastanın tam adı yalnızca reçetenin aktarıldığı bilgisayarda, şifreli olarak durur. Reçete ve analiz kayıtları Türkiye'deki sunucularda saklanır." },
      { q: "Hastamın adı ve TC'si sunucularınıza geliyor mu?", a: "Hayır. Reçeteler Medula'dan aktarılırken TC kimlik numarası gönderilmez, addan da yalnızca baş harfler (A*** Y***) gönderilir. Tam ad, reçetenin aktarıldığı bilgisayarda şifreli olarak saklanır." },
      { q: "Hasta adını neden bazı bilgisayarlarda baş harflerle görüyorum?", a: "Tam ad yalnızca reçetenin aktarıldığı bilgisayarda bulunur. Ekibinizin diğer bilgisayarlarına sunucudan yalnızca baş harfler gelir." },
      { q: "Doktorun hangi bilgileri gönderiliyor?", a: "Yalnızca branşı ve çalıştığı sağlık tesisi; SUT kuralları bunlara göre değişir. Doktorun adı ve diploma numarası gönderilmez." },
      { q: "Medula şifremi görebiliyor musunuz?", a: "Hayır. Medula şifreniz sunucularımıza gönderilmez. Otomatik girişi açarsanız şifreniz yalnızca kendi bilgisayarınızda, şifrelenerek saklanır." },
      { q: "Verilerim nerede saklanıyor?", a: "Eczane hesabınız, reçete ve analiz kayıtlarınız Türkiye'deki sunucularda saklanır." },
      { q: "Reçeteyi genel bir yapay zeka sohbet botuna yapıştırmaktan farkı ne?", a: "Sohbet botuna yapıştırdığınız metin, içindeki hasta adı ve TC kimlik numarasıyla birlikte gider. RaporinAI reçeteyi Medula'dan kendisi okur ve bu alanları göndermeden önce ayıklar." },
    ],
  },
];

const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": PAGE_URL,
  url: PAGE_URL,
  name: title,
  description,
  inLanguage: "tr-TR",
  dateModified: DATA_SECURITY_UPDATED_AT,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  publisher: { "@id": `${SITE_URL}/#organization` },
};
const updatedLabel = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(DATA_SECURITY_UPDATED_AT));

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Veri Güvenliği", item: PAGE_URL },
  ],
};

export default function DataSecurityPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <FaqSchema faqs={FAQS} id={`${PAGE_URL}#sss`} />

      <main className="bg-white">
        <section className="bg-gradient-to-b from-[#E6FFF9] via-[#F5FFFC] to-white px-6 pt-32 pb-16">
          <div className="mx-auto max-w-4xl text-center">
            <nav aria-label="Sayfa yolu" className="text-sm text-gray-500">
              <Link href="/" className="hover:text-[#0F918B]">Ana Sayfa</Link>
              <span className="mx-2 text-gray-300">/</span>
              <span className="text-gray-700">Veri Güvenliği</span>
            </nav>
            <p className="mt-6 text-base font-bold text-teal-700">RaporinAI&apos;de KVKK ve veri güvenliği</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-gray-900 text-balance sm:text-5xl">
              Hastanızın kimliği{" "}
              <span className="bg-gradient-to-r from-[#17C6A3] to-[#0F918B] bg-clip-text text-transparent">eczanenizde kalır</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
              Reçeteler Medula&apos;dan aktarılırken hasta ve doktorun kimlik bilgileri daha sizin bilgisayarınızdayken ayıklanır.
              Bu sayfada neyin sizde kaldığını ve analizin hangi bilgilerle yapıldığını anlatıyoruz.
            </p>
            <ul className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium text-gray-700">
              {[[ShieldCheck, "KVKK'ya uygun"], [MapPin, "Kayıtlar Türkiye'de saklanır"], [Lock, "Medula şifresi sizde kalır"]].map(([Icon, text]) => (
                <li key={text} className="flex items-center gap-2 rounded-xl bg-white/80 px-3.5 py-2.5 ring-1 ring-teal-100">
                  <Icon size={17} className="text-teal-600" aria-hidden="true" /> {text}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-gray-500">Son güncelleme: <time dateTime={DATA_SECURITY_UPDATED_AT}>{updatedLabel}</time></p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">Bir reçete nasıl kontrol edilir?</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {STEPS.map(({ Icon, title: name, body }, i) => (
              <li key={name} className={`rounded-2xl border p-6 ${i === 1 ? "border-teal-300 bg-[#F0FDFA] shadow-lg shadow-teal-900/5" : "border-teal-100 bg-white shadow-sm"}`}>
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#17C6A3] to-[#0F918B] text-white"><Icon size={21} aria-hidden="true" /></span>
                  <span className="text-3xl font-extrabold text-teal-200" aria-hidden="true">{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-gray-900">{name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-[#F4FDFB] px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">Ne kalır, ne gider?</h2>
            <p className="mt-2 text-center text-gray-600">Medula&apos;dan reçete aktarımındaki başlıca bilgiler</p>
            <div className="mt-10">
              <DataFlowPanel
                stays={{ title: "Bilgisayarınızda kalır", subtitle: "Sunucularımıza gönderilmez", items: dataFlow.stays }}
                sent={{ title: "Analize gider", subtitle: "Reçete kontrolünde kullanılan başlıca bilgiler", items: dataFlow.sent }}
              />
            </div>
          </div>
        </section>

        {/* SSS: cevaplar kapalıyken de HTML'de (details) */}
        <section id="sss" className="mx-auto max-w-3xl px-6 py-16">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">Sıkça sorulan sorular</h2>
          <div className="mt-10 space-y-3">
            {FAQS[0].questions.map((item) => (
              <details key={item.q} className="group rounded-2xl border border-teal-100 bg-white px-6 shadow-sm open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown size={20} className="shrink-0 text-teal-600 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="border-t border-teal-50 pb-5 pt-4 leading-relaxed text-gray-600">{item.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href={NOTICE_URL} className="inline-flex items-center gap-2 font-semibold text-teal-700 underline underline-offset-4 hover:text-teal-900">
              <FileCheck2 size={18} aria-hidden="true" /> Eczaneler için aydınlatma metni
            </Link>
          </p>
        </section>

        <section className="px-6 pb-24">
          <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-[#0F918B] to-[#17C6A3] px-8 py-12 text-center text-white shadow-xl shadow-teal-900/10 sm:px-12">
            <h2 className="text-3xl font-extrabold tracking-tight">Kendi reçetelerinizle ücretsiz deneyin</h2>
            <Link href="/kayit" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-8 font-semibold text-[#0F918B] shadow-lg transition-transform hover:-translate-y-0.5">
              Ücretsiz hesap oluşturun <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
