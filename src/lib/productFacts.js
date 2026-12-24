export const SITE_URL = "https://raporin.com";

// Ana sayfa, llms.txt ve şemada aynı sayı yazar; güncellenince tek yerden değişir.
export const PHARMACY_COUNT = "1.300+";

// SoftwareApplication, llms.txt ve web asistanı için kamuya açık ürün bilgileri. Fiyat rakamları burada yazmaz:
// admin paneldeki katalogdan pricingFacts ile üretilir.
export const product = {
  name: "RaporinAI",
  description: "RaporinAI, Türkiye’deki eczaneler için yapay zeka destekli bir reçete ve rapor kontrol programıdır. Medula’dan reçete aktarımı, PDF ile tekil rapor kontrolü, toplu analiz, canlı takip ve reçete–rapor doz karşılaştırması sunar; SUT kriterlerine göre değerlendirme sonuçlarını gerekçesiyle gösterir.",
  limitation: "RaporinAI eczacının kontrol sürecini destekler. Analiz sonuçları eczacı tarafından değerlendirilmelidir; SGK ödeme onayı veya kesintisizlik garantisi vermez.",
  facts: [
    { label: "Kimler için?", value: "Türkiye’deki eczacılar ve eczane ekipleri" },
    { label: "Kullanım", value: `${PHARMACY_COUNT} eczane RaporinAI kullanıyor` },
    { label: "Platform", value: "Windows 10/11 masaüstü uygulaması; eczane otomasyon programınızdan bağımsız çalışır" },
    { label: "Veri aktarımı", value: "Medula’dan reçete aktarımı veya PDF rapor yükleme" },
    { label: "Reçete türleri", value: "A, B ve C grubu reçetelerin tamamı; raporlu ve raporsuz ilaçlar" },
    { label: "Kontrol kapsamı", value: "SUT kriterleri, rapor koşulları, reçete–rapor doz uyumu ve raporsuz ilaçların yazım kuralları" },
    { label: "Çalışma biçimi", value: "Tekil ilaç analizi, fatura dönemindeki reçetelerin toplu analizi ve kaydedilen reçetelerin canlı takibi" },
    { label: "Ücret", value: "Yıllık ve aylık abonelik paketleri; öne çıkan paket reçete sınırı olmayan Sınırsız yıllık pakettir. Güncel fiyatlar: https://raporin.com/fiyatlandirma" },
    { label: "Veri güvenliği", value: "Analizler hasta kimliğinden bağımsız (anonim) yapılır; hasta TC kimlik numarası, adı soyadı ve rapor numarası sunuculara gönderilmez ve saklanmaz. Veriler Türkiye’de saklanır." },
  ],
  features: [
    "Medula’dan reçete aktarımı",
    "PDF ile tekil rapor kontrolü",
    "A, B ve C grubu reçetelerin toplu analizi",
    "Raporsuz ilaçların kredi harcamadan kontrolü",
    "Kaydedilen reçetelerin canlı takibi",
    "Reçete–rapor doz karşılaştırması",
    "SUT kriterlerine göre açıklamalı analiz sonuçları",
    "Hasta kimliğinden bağımsız (anonim) analiz",
    "Verilerin Türkiye’de saklanması",
  ],
};

/**
 * KVKK ve güvenlik vurguları (llms.txt; ana sayfada Öne Çıkan Özellikler'deki KVKK kartı aynı iddiaları kısaca yazar). Her cümlenin teknik
 * karşılığı vardır; kanıtı olmayan bir iddia (ör. "veri hiçbir zaman yurt dışına çıkmaz") eklenmez:
 * yapay zeka modeli Frankfurt'ta çalışır, oraya yalnızca kimlik bilgisi içermeyen veri gider.
 */
export const securityFacts = [
  {
    title: "Analizler anonim yapılır",
    body: "Analiz hastadan bağımsızdır: hasta TC kimlik numarası, adı soyadı ve rapor numarası sunucularımıza gönderilmez ve saklanmaz.",
  },
  {
    title: "Veriler Türkiye'de saklanır",
    body: "Eczane hesabınız, reçete ve analiz kayıtlarınız Türkiye'deki sunucularda saklanır.",
  },
  {
    title: "Medula şifreniz sizde kalır",
    body: "Medula'ya giriş, uygulamanın içindeki tarayıcıdan sizin tarafınızdan yapılır; Medula şifreniz sunucularımıza gönderilmez.",
  },
  {
    title: "KVKK'ya uygun işleme",
    body: "Kişisel veriler 6698 sayılı KVKK kapsamında, yalnızca hizmetin gerektirdiği ölçüde işlenir.",
    link: { href: "/kvkk/eczaneler-icin-aydinlatma-metni", label: "Eczaneler için aydınlatma metni" },
  },
];

/** SoftwareApplication şeması; `offers` güncel katalogdan (pricingFacts) gelir, yoksa basılmaz. */
export function buildSoftwareSchema({ description, offers }) {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#software`,
    name: product.name,
    url: SITE_URL,
    description: description ?? product.description,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Eczane reçete ve rapor kontrol programı",
    operatingSystem: "Windows",
    inLanguage: "tr-TR",
    audience: { "@type": "Audience", audienceType: "Eczacılar ve eczane ekipleri" },
    publisher: { "@id": `${SITE_URL}/#organization` },
    screenshot: `${SITE_URL}/screens/toplu-analiz-paneli.png`,
    featureList: product.features,
    ...(offers ? { offers } : {}),
  };
}
