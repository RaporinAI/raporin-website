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
    { label: "Veri güvenliği", value: "RaporinAI KVKK’ya uygun çalışır. Reçeteler Medula’dan aktarılırken hastanın TC kimlik numarası ve tam adı ile doktorun adı eczanenin bilgisayarında ayıklanır, sunuculara gönderilmez. Kayıtlar Türkiye’de saklanır." },
  ],
  features: [
    "Medula’dan reçete aktarımı",
    "PDF ile tekil rapor kontrolü",
    "A, B ve C grubu reçetelerin toplu analizi",
    "Raporsuz ilaçların kredi harcamadan kontrolü",
    "Kaydedilen reçetelerin canlı takibi",
    "Reçete–rapor doz karşılaştırması",
    "SUT kriterlerine göre açıklamalı analiz sonuçları",
    "Hasta ve doktor kimlik bilgilerinin eczanenin bilgisayarında ayıklanması",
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
    title: "Kimlik bilgileri eczanede kalır",
    body: "Reçeteler Medula'dan aktarılırken hastanın TC kimlik numarası ve tam adı, doktorun adı ve rapor numarası eczanenin bilgisayarında ayıklanır, sunucularımıza gönderilmez.",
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

/**
 * Medula'dan reçete aktarımında hangi bilgi eczanenin bilgisayarında kalır, hangisi sunucuya gider (ana sayfa,
 * PrivacySection). Masaüstünün gönderdiği alanlar değişince güncellenir. `sent` başlıca bilgilerdir, tam liste değildir
 * (hastanın doğum tarihi ve cinsiyeti de gönderilir); metinlerde "tam liste" ya da "yalnızca bunlar" denmez.
 */
export const privacyFlow = {
  stays: ["Hasta adı soyadı", "Hasta TC kimlik numarası", "Doktor adı ve diploma numarası", "Medula şifreniz"],
  sent: ["Tanı ve rapor bilgileri", "İlaç bilgileri", "Doz ve kullanım şekli", "Doktorun branşı"],
};

/** /veri-guvenligi içeriğinin son güncellenme günü: sayfada, şemada ve sitemap'te yazar. İçerik değişince güncellenir. */
export const DATA_SECURITY_UPDATED_AT = "2026-12-29";

/** privacyFlow'un açıklamalı hâli (/veri-guvenligi ve web asistanı). `sent` için aynı kural geçerlidir: başlıca bilgiler. */
export const dataFlow = {
  stays: [
    { title: "Hastanın tam adı", body: "Reçetenin aktarıldığı bilgisayarda şifreli saklanır; reçete yeniden aktarılmazsa 180 gün sonra silinir." },
    { title: "Hastanın TC kimlik numarası", body: "Sunucularımıza gönderilmez." },
    { title: "Doktorun adı ve diploma numarası", body: "Sunucularımıza gönderilmez." },
    { title: "Rapor ve rapor takip numarası", body: "Numaranın kendisi gönderilmez." },
    { title: "Medula şifreniz", body: "Otomatik girişi açarsanız yalnızca bilgisayarınızda, şifrelenerek saklanır." },
  ],
  sent: [
    { title: "Reçete bilgileri", body: "Reçete numarası, tarihleri, tanılar, ilaçlar, doz ve kullanım şekli." },
    { title: "Rapor bilgileri", body: "Tarihler, tanılar, etkin madde ve dozlar, tetkik değerleri ve doktorun rapora yazdığı açıklama." },
    { title: "E-reçete notları", body: "Doktorun notlarındaki hasta adı, TC kimlik ve cep telefonu numaraları gönderilmeden önce gizlenir." },
    { title: "Hastanın baş harfleri", body: "Reçeteyi listede ayırt edebilmeniz için (A*** Y***)." },
    { title: "İlaç ve rapor geçmişi", body: "Devam tedavisi ve doz kontrolü için hastanın Medula'daki önceki ilaçları ve raporları." },
    { title: "Doktorun branşı ve sağlık tesisi", body: "SUT'taki branş ve tesis koşullarını kontrol etmek için." },
  ],
};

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
