import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  ChevronDown,
  Gift,
  Infinity as InfinityIcon,
  MapPin,
  MessageCircle,
  Rocket,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";
import Footer from "../../components/Footer";
import PricingSection from "../../components/PricingSection";
import PricingInfoLine from "../../components/pricing/PricingInfoLine";
import ProductSchema from "../../components/ProductSchema";
import FaqSchema from "../../components/FaqSchema";
import { getPublicCatalog } from "../../lib/billing/publicCatalog";
import { pricingFacts } from "../../lib/billing/pricingFacts";
import { formatTL, formatTL2 } from "../../lib/billing/catalog";
import { homeFaqs, withPricingFaqs } from "../../lib/homeFaqs";
import { PHARMACY_COUNT, SITE_URL } from "../../lib/productFacts";

// Fiyatlar ve indirimler admin panelden gelir; sayfa en geç 5 dakikada bir yeniden üretilir. Sayfadaki her rakam
// katalogdan (pricingFacts) okunur; metne elle fiyat yazılmaz.
export const revalidate = 300;

const PAGE_URL = `${SITE_URL}/fiyatlandirma`;

export async function generateMetadata() {
  const facts = pricingFacts(await getPublicCatalog());
  const title = "RaporinAI Fiyatları: Yıllık Sınırsız Paket ve Kredili Paketler";
  const description = `${facts.headline} ${facts.welcome}`.slice(0, 300);
  return {
    title: { absolute: `${title} | RaporinAI` },
    description,
    alternates: { canonical: PAGE_URL, languages: {} },
    openGraph: { title, description, url: PAGE_URL, siteName: "RaporinAI", locale: "tr_TR", type: "website", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: title }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

const perCredit = (value) => (value ? `${formatTL2(value)} ₺` : "Sınırsız");

/** Hero'nun sağındaki öne çıkan paket kartı: yıllık Sınırsız (yoksa yıllık indirimi en büyük paket). */
function FeaturedPlan({ plan }) {
  const y = plan.yearly;
  return (
    <div className="relative rounded-3xl border-2 border-[#FF6B3D] bg-white p-7 shadow-[0_24px_60px_-24px_rgba(255,107,61,0.45)] sm:p-8">
      {y.discount > 0 && y.list && (
        <span className="absolute -top-3.5 left-7 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF6B3D] to-[#E8344E] px-3 py-1 text-xs font-extrabold text-white shadow-md shadow-[#FF6B3D]/30">
          <Rocket size={13} aria-hidden="true" /> Lansmana özel %{y.discount} indirim
        </span>
      )}
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold uppercase tracking-wider text-[#C2410C]">Yoğun eczaneler için</p>
        {plan.unlimited && (
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1EA] text-[#E8344E]">
            <InfinityIcon size={22} aria-hidden="true" />
          </span>
        )}
      </div>
      <h2 className="mt-2 text-2xl font-extrabold text-gray-900">{plan.name} yıllık paket</h2>
      <p className="mt-1 text-sm text-gray-600">
        {plan.unlimited ? "Reçete sınırı yok, kredi saymaya gerek yok." : `Ayda ${formatTL(plan.credits)} reçete analizi.`}
      </p>

      <div className="mt-6">
        {y.list && <p className="text-sm text-gray-400 line-through">{formatTL(y.list)} ₺</p>}
        <p className="flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-5xl font-extrabold tracking-tight text-gray-900">{formatTL(y.net)} ₺</span>
          <span className="text-sm text-gray-500">+KDV / yıl</span>
        </p>
        <p className="mt-1 text-sm text-gray-600">
          Aylık ortalama <strong className="font-semibold text-gray-900">{formatTL(Math.round(y.perMonth))} ₺</strong> · Tek ödeme
        </p>
      </div>

      <ul className="mt-6 space-y-2.5 text-sm text-gray-700">
        {[
          plan.unlimited ? "Sınırsız reçete ve rapor analizi" : `Yılda ${formatTL(plan.credits * 12)} reçete analizi`,
          "SUT kriterlerine göre gerekçeli sonuçlar",
          "Sınırsız kullanıcı ve bilgisayar",
        ].map((item) => (
          <li key={item} className="flex items-start gap-2">
            <Check size={17} className="mt-0.5 shrink-0 text-[#17C6A3]" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>

      <a
        href="#fiyatlandirma"
        className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FF6B3D] to-[#E8344E] px-5 text-sm font-semibold text-white shadow-lg shadow-[#FF6B3D]/25 transition-opacity hover:opacity-90"
      >
        {plan.name} paketi seç <ArrowRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}

export default async function PricingPage() {
  const catalog = await getPublicCatalog();
  const facts = pricingFacts(catalog);
  // Fiyat sayfasında yalnızca paket, kredi ve güvenlik soruları (fiyat soruları güncel katalogdan).
  const order = ["Paket ve Kredi", "Güvenlik"];
  const faqs = withPricingFaqs(homeFaqs, facts)
    .filter((group) => order.includes(group.category))
    .sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
  // Tablo öne çıkan paketle başlar, diğerleri yıllık fiyat sırasıyla.
  const rows = [...facts.rows].sort(
    (a, b) => (b === facts.featured) - (a === facts.featured) || (a.yearly?.net ?? 0) - (b.yearly?.net ?? 0)
  );
  const featured = facts.featured?.yearly ? facts.featured : null;

  const trust = [
    { Icon: Store, text: `${PHARMACY_COUNT} eczane kullanıyor` },
    { Icon: Gift, text: catalog.welcomeCredits > 0 ? `${formatTL(catalog.welcomeCredits)} ücretsiz kredi` : "Ücretsiz hesap" },
    { Icon: BadgeCheck, text: "Kredi kartı gerekmez" },
    { Icon: CalendarCheck, text: "Taahhüt yok" },
  ];

  const included = [
    { Icon: Users, title: "Sınırsız kullanıcı ve bilgisayar", body: "Çalışanlarınıza ayrı kullanıcı açın; uygulamayı istediğiniz kadar bilgisayara kurun. Ek ücret yok." },
    { Icon: CalendarCheck, title: "Taahhüt yok", body: "Aboneliğinizi Hesabım > Paketim bölümünden istediğiniz an iptal edin; dönem sonuna kadar kullanmaya devam edin." },
    { Icon: Gift, title: "Ücretsiz deneme", body: facts.welcome },
    { Icon: ShieldCheck, title: "Kimlik bilgileri sizde kalır", body: "Reçete aktarılırken hastanın TC'si ve tam adı ile doktorun adı bilgisayarınızda ayıklanır, sunucularımıza gönderilmez." },
    { Icon: MapPin, title: "Veriler Türkiye'de", body: "Eczane hesabınız, reçete ve analiz kayıtlarınız Türkiye'deki sunucularda saklanır." },
    { Icon: MessageCircle, title: "WhatsApp ve e-posta desteği", body: "Sorunuz olduğunda destek ekibimize WhatsApp veya e-postayla ulaşın." },
  ];

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Fiyatlandırma", item: PAGE_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <ProductSchema catalog={catalog} />
      <FaqSchema faqs={faqs} id={`${PAGE_URL}#sss`} />

      <main className="[&_:target]:scroll-mt-[calc(8rem_+_var(--site-banner-h))]">
        {/* Hero: solda başlık ve güven satırı, sağda öne çıkan paket */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#E6FFF9] via-[#F5FFFC] to-white pt-32 pb-16">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-teal-200/30 blur-3xl" />
            <div className="absolute top-10 right-0 h-96 w-96 rounded-full bg-orange-200/25 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <nav aria-label="Sayfa yolu" className="text-sm text-gray-500">
                <Link href="/" className="hover:text-[#0F918B]">Ana Sayfa</Link>
                <span className="mx-2 text-gray-300">/</span>
                <span className="text-gray-700">Fiyatlandırma</span>
              </nav>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 text-balance sm:text-5xl">
                RaporinAI{" "}
                <span className="bg-gradient-to-r from-[#17C6A3] to-[#0F918B] bg-clip-text text-transparent">fiyatları</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-600">
                Yapay zeka destekli reçete ve rapor kontrolü. Eczanenizin reçete yoğunluğuna göre paket seçin; yoğun
                eczaneler için kredi saymaya gerek bırakmayan Sınırsız paket var.
              </p>
              <ul className="mt-8 grid max-w-lg grid-cols-2 gap-3">
                {trust.map(({ Icon, text }) => (
                  <li key={text} className="flex items-center gap-2.5 rounded-xl bg-white/80 px-3.5 py-2.5 text-sm font-medium text-gray-700 ring-1 ring-teal-100">
                    <Icon size={17} className="shrink-0 text-teal-600" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-gray-500">Fiyatlar KDV hariçtir · {facts.updated} itibarıyla günceldir</p>
            </div>

            {featured && <FeaturedPlan plan={featured} />}
          </div>
        </section>

        {/* Tüm paketler (ana sayfadaki kartlar ve satın alma akışı) */}
        <div className="bg-gradient-to-b from-white to-[#F4FDFB] pt-6 pb-20">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">Tüm paketler</h2>
            <PricingInfoLine className="mt-3" />
          </div>
          <PricingSection initialCatalog={catalog} showHeading={false} showCta={false} className="pt-8" />
        </div>

        {/* Karşılaştırma tablosu: aylık ve yıllık fiyatlar birlikte, reçete başı maliyetle */}
        <section className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">Paketleri karşılaştırın</h2>
          <p className="mt-2 text-center text-gray-600">Yıllık pakette reçete başına ödediğiniz tutar belirgin şekilde düşer.</p>
          <div className="mt-10 overflow-x-auto rounded-3xl border border-teal-100 bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-b border-teal-100 text-xs uppercase tracking-wider text-gray-500">
                  <th scope="col" className="px-6 py-4 font-semibold">Paket</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Aylık reçete</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Yıllık fiyat</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Reçete başı (yıllık)</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Aylık ödemede</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map((row) => {
                  const isFeatured = row === facts.featured;
                  return (
                    <tr key={row.key} className={isFeatured ? "bg-gradient-to-r from-[#FFF4EE] to-white" : ""}>
                      <th scope="row" className="px-6 py-5 align-top">
                        <span className="flex items-center gap-2 text-base font-bold text-gray-900">
                          {row.name}
                          {isFeatured && (
                            <span className="rounded-md bg-gradient-to-r from-[#FF6B3D] to-[#E8344E] px-1.5 py-0.5 text-[11px] font-bold text-white">
                              Öne çıkan
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-xs font-normal text-gray-500">{row.description}</span>
                      </th>
                      <td className="px-6 py-5 align-top font-semibold text-gray-900">
                        {row.unlimited ? (
                          <span className="inline-flex items-center gap-1"><InfinityIcon size={16} aria-hidden="true" /> Sınırsız</span>
                        ) : (
                          formatTL(row.credits)
                        )}
                      </td>
                      <td className="px-6 py-5 align-top">
                        {row.yearly ? (
                          <>
                            <span className="text-base font-bold text-gray-900">{formatTL(row.yearly.net)} ₺</span>
                            {row.yearly.list && (
                              <span className="mt-0.5 block text-xs text-gray-400">
                                <span className="line-through">{formatTL(row.yearly.list)} ₺</span>
                                {row.yearly.discount > 0 && <span className="ml-1.5 font-semibold text-[#C2410C]">%{row.yearly.discount} indirim</span>}
                              </span>
                            )}
                            {!row.yearly.list && row.yearly.savingVsMonthly > 0 && (
                              <span className="mt-0.5 block text-xs text-teal-700">Aylığa göre {formatTL(row.yearly.savingVsMonthly)} ₺ daha az</span>
                            )}
                          </>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="px-6 py-5 align-top font-semibold text-gray-900">{row.yearly ? perCredit(row.yearly.perCredit) : "—"}</td>
                      <td className="px-6 py-5 align-top text-gray-600">{row.monthly ? `${formatTL(row.monthly.net)} ₺ / ay` : "—"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-xs text-gray-500">Fiyatlar KDV hariçtir. Kredi yetmezse paketinizi yükseltebilir ya da ek kredi alabilirsiniz.</p>
        </section>

        {/* Her pakette */}
        <section className="bg-[#F4FDFB] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">Her pakette</h2>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {included.map(({ Icon, title, body }) => (
                <li key={title} className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-50 to-emerald-100 text-teal-600 ring-1 ring-teal-100">
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-bold text-gray-900">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SSS: cevaplar kapalıyken de HTML'de (details) */}
        <section id="sss" className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-900">Sıkça sorulan sorular</h2>
          <div className="mt-10 space-y-3">
            {faqs.flatMap((group) => group.questions).map((item) => (
              <details key={item.q} className="group rounded-2xl border border-teal-100 bg-white px-6 shadow-sm open:shadow-md">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown size={20} className="shrink-0 text-teal-600 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="border-t border-teal-50 pb-5 pt-4 leading-relaxed text-gray-600">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Kapanış çağrısı */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F918B] to-[#17C6A3] px-8 py-12 text-center text-white shadow-xl shadow-teal-900/10 sm:px-12">
            <h2 className="text-3xl font-extrabold tracking-tight">Kendi reçetelerinizle ücretsiz deneyin</h2>
            <p className="mx-auto mt-3 max-w-xl text-teal-50">{facts.welcome}</p>
            <Link
              href="/kayit"
              className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-8 font-semibold text-[#0F918B] shadow-lg transition-transform hover:-translate-y-0.5"
            >
              Ücretsiz hesap oluşturun <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
