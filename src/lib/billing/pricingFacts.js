// Fiyatların düz metin özeti: arama motorları ve yapay zeka araçları kartlardaki parçalı rakamları değil, bu
// cümleleri alıntılar. Rakamlar, indirimler ve deneme kredisi her zaman admin paneldeki kataloğun o anki
// hâlinden üretilir (sunucuda getPublicCatalog); metne elle fiyat yazılmaz. Sıra bilerek yıllıktan başlar ve
// öne çıkan paket (sınırsız yıllık) ilk cümlededir.
import { formatTL, formatTL2 } from "./catalog";
import { SITE_URL } from "../productFacts";

const tl = (value) => `${formatTL(value)} ₺`;
const discountOf = (price) =>
  price?.listPrice > price?.netPrice ? Math.round((1 - price.netPrice / price.listPrice) * 100) : 0;

function toRow(plan) {
  const yearly = plan.prices.YEARLY ?? null;
  const monthly = plan.prices.MONTHLY ?? null;
  const base = yearly ?? monthly;
  const credits = base.credits !== undefined ? base.credits : plan.credits;
  // Üstü çizili yıllık fiyat aylık ödemenin 12 katıysa indirim değil "aylık ödemeye göre tasarruf"tur.
  const listIsMonthlyTotal = Boolean(yearly && monthly && Math.abs(yearly.listPrice - monthly.netPrice * 12) < 0.01);
  return {
    key: plan.key,
    name: plan.name,
    description: plan.description,
    unlimited: credits == null,
    credits,
    fairUseCap: base.fairUseCap ?? null,
    yearly: yearly && {
      net: yearly.netPrice,
      list: !listIsMonthlyTotal && yearly.listPrice > yearly.netPrice ? yearly.listPrice : null,
      discount: listIsMonthlyTotal ? 0 : discountOf(yearly),
      savingVsMonthly: monthly && monthly.netPrice * 12 > yearly.netPrice ? monthly.netPrice * 12 - yearly.netPrice : 0,
      perMonth: yearly.netPrice / 12,
      perCredit: credits ? yearly.netPrice / (credits * 12) : null,
    },
    monthly: monthly && {
      net: monthly.netPrice,
      list: monthly.listPrice > monthly.netPrice ? monthly.listPrice : null,
      perCredit: credits ? monthly.netPrice / credits : null,
    },
  };
}

function unlimitedText(row) {
  return row.fairUseCap
    ? `kredi saymaya gerek yok (adil kullanım sınırı ayda ${formatTL(row.fairUseCap)} reçete)`
    : "reçete sınırı yok, kredi saymaya gerek yok";
}

function yearlySentence(row) {
  const y = row.yearly;
  const discount =
    y.discount && y.list
      ? `; normal fiyatı ${tl(y.list)}, şu an %${y.discount} indirimli`
      : y.savingVsMonthly
        ? `; aylık ödemeye göre ${tl(y.savingVsMonthly)} daha az`
        : "";
  if (row.unlimited) {
    return `${row.name} yıllık paket: ${unlimitedText(row)}. Yıllık ${tl(y.net)} + KDV (aylık ortalama ${tl(Math.round(y.perMonth))})${discount}.`;
  }
  return `${row.name} yıllık paket: ayda ${formatTL(row.credits)} reçete analizi, yıllık ${tl(y.net)} + KDV (reçete başı ${formatTL2(y.perCredit)} ₺)${discount}.`;
}

/**
 * @returns {{
 *   rows: object[], featured: object|null, headline: string, lines: string[], summary: string,
 *   welcome: string, offers: object|null, updated: string
 * }}
 */
export function pricingFacts(catalog, now = new Date()) {
  const rows = (catalog?.plans ?? []).filter((plan) => plan.prices.YEARLY || plan.prices.MONTHLY).map(toRow);
  // Öne çıkan: yıllık fiyatı olan sınırsız paket; yoksa yıllık indirimi en büyük paket.
  const featured =
    rows.find((row) => row.unlimited && row.yearly) ??
    [...rows].filter((row) => row.yearly).sort((a, b) => b.yearly.discount - a.yearly.discount)[0] ??
    null;
  // Yıllık paketler: önce öne çıkan, sonra fiyat sırasıyla.
  const yearlyRows = rows
    .filter((row) => row.yearly && row !== featured)
    .sort((a, b) => a.yearly.net - b.yearly.net);
  const monthlyRows = rows.filter((row) => row.monthly);

  const welcome =
    catalog?.welcomeCredits > 0
      ? `Kayıt olan her eczaneye ${formatTL(catalog.welcomeCredits)} ücretsiz kredi (${formatTL(catalog.welcomeCredits)} reçete analizi) tanımlanır${
          catalog.welcomeCreditDays ? `, ${catalog.welcomeCreditDays} gün geçerlidir` : ""
        }; kredi kartı gerekmez.`
      : "Hesap oluşturmak ücretsizdir; kredi kartı gerekmez.";

  const monthlyLine = monthlyRows.length
    ? `Aylık ödemede: ${monthlyRows.map((row) => `${row.name} ${tl(row.monthly.net)}`).join(", ")} (+KDV / ay).`
    : null;

  const lines = [
    featured?.yearly && yearlySentence(featured),
    ...yearlyRows.map(yearlySentence),
    monthlyLine,
    "1 kredi = 1 reçete analizi; reçetedeki raporlu ilaçların hepsi aynı krediyle analiz edilir.",
    "Raporsuz reçetelerin (raporsuz ilaçların) kontrolü tamamen ücretsizdir; kredi harcamaz.",
    welcome,
    "Taahhüt yoktur; eczanedeki çalışan kullanıcıları ve bilgisayar sayısı için ek ücret alınmaz.",
  ].filter(Boolean);

  const headline = featured?.yearly
    ? featured.unlimited
      ? `${featured.name} yıllık paket ${tl(featured.yearly.net)} + KDV${featured.yearly.discount ? ` (%${featured.yearly.discount} indirim)` : ""}: ${unlimitedText(featured)}.`
      : yearlySentence(featured)
    : "Aylık veya yıllık abonelik paketleri.";

  const cheapestYearly = rows.filter((row) => row.yearly).sort((a, b) => a.yearly.net - b.yearly.net)[0];
  const summary = [
    featured?.yearly ? yearlySentence(featured) : null,
    cheapestYearly && cheapestYearly !== featured
      ? `Kredili yıllık paketler ${tl(cheapestYearly.yearly.net)} + KDV'den başlar${
          cheapestYearly.yearly.perCredit ? ` (reçete başı ${formatTL2(cheapestYearly.yearly.perCredit)} ₺)` : ""
        }.`
      : null,
    monthlyLine,
    welcome,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    rows,
    featured,
    headline,
    lines,
    summary,
    welcome,
    offers: buildOffers(rows),
    updated: now.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" }),
  };
}

/** SoftwareApplication.offers: her paket ve dönem ayrı Offer; fiyatlar sayfada görünenle aynı (KDV hariç). */
function buildOffers(rows) {
  const offers = rows.flatMap((row) =>
    [
      row.yearly && { period: "yıllık", unit: "ANN", net: row.yearly.net },
      row.monthly && { period: "aylık", unit: "MON", net: row.monthly.net },
    ]
      .filter(Boolean)
      .map(({ period, unit, net }) => ({
        "@type": "Offer",
        name: `${row.name} (${period})`,
        description: row.unlimited ? "Sınırsız reçete analizi" : `Ayda ${row.credits} reçete analizi`,
        price: net,
        priceCurrency: "TRY",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: net,
          priceCurrency: "TRY",
          valueAddedTaxIncluded: false,
          referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: unit },
        },
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/fiyatlandirma`,
      }))
  );
  if (offers.length === 0) return null;
  const prices = offers.map((offer) => offer.price);
  return {
    "@type": "AggregateOffer",
    priceCurrency: "TRY",
    lowPrice: Math.min(...prices),
    highPrice: Math.max(...prices),
    offerCount: offers.length,
    offers,
    url: `${SITE_URL}/fiyatlandirma`,
  };
}
