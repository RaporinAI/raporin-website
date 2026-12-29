// Görünür SSS ve JSON-LD aynı içerikten üretilir. İlk cevap ProductSchema'nın açıklamasıdır.
// Sorular kısa tutulur; yalnızca eczacının karar verirken sorduğu konular. Fiyat ve kredi miktarı burada elle
// yazılmaz (admin panelden değişir): fiyat soruları sayfada withPricingFaqs ile güncel katalogdan eklenir.
export const homeFaqs = [
  {
    category: "Genel",
    questions: [
      {
        q: "RaporinAI nedir ve nasıl çalışır?",
        a: "RaporinAI, eczaneler için yapay zekâ destekli reçete ve rapor kontrol programıdır. Uygulamanın içinden Medula'ya girip dönemin reçetelerini tek tıkla aktarırsınız; ister tek bir ilacı, ister dönemin tamamını analiz edersiniz. Her ilaç için uygun, dikkat edilmeli ya da uygun değil sonucunu nedeniyle birlikte görürsünüz."
      },
      {
        q: "Kurulum zor mu? Hangi bilgisayarda çalışır?",
        a: "Hayır. Windows 10 veya 11 yüklü bilgisayarınıza masaüstü uygulamasını kurup hesabınızla giriş yapmanız yeterli. Teknik bilgi gerekmez; Medula'ya her zamanki gibi girer, dönemi seçip aktarırsınız."
      },
      {
        q: "Eczanedeki çalışanlarım da kullanabilir mi?",
        a: "Evet, üstelik ücretsiz. Hesabım > Ekip bölümünden çalışanlarınıza ayrı kullanıcı açabilirsiniz; uygulamayı eczanedeki istediğiniz kadar bilgisayara kurup herkes kendi hesabıyla giriş yapar. Tüm ekip eczanenizin paketini ve kredisini ortak kullanır."
      }
    ]
  },
  {
    category: "Analiz",
    questions: [
      {
        q: "Hangi reçeteleri analiz edebilirim?",
        a: "A, B ve C grubu reçetelerin hepsini. Raporlu ilaçlar rapor ve reçete uyumuyla birlikte SUT kurallarına göre, raporsuz ilaçlar SUT'un raporsuz yazım kurallarına göre (tanı, hekim branşı, kutu sayısı gibi) analiz edilir. Raporsuz ilaçların analizi kredilerinizden düşmez."
      },
      {
        q: "Analizde neler kontrol ediliyor?",
        a: "Rapor ve reçete güncel SUT kurallarına göre değerlendirilir: tanı kodlarının uyumu, ilacın SUT kısıtlamaları ve reçetedeki dozun rapordaki dozu aşıp aşmadığı. Uyumsuzluk varsa nedeni açıkça gösterilir. SUT güncellemeleri RaporinAI ekibi tarafından takip edilir; sizin bir şey yapmanız gerekmez."
      }
    ]
  },
  {
    category: "Güvenlik",
    questions: [
      {
        q: "Medula şifremi sizinle paylaşmam gerekiyor mu?",
        a: "Hayır. Medula'ya uygulamanın içindeki güvenli tarayıcıdan kendi bilgilerinizle girersiniz; şifreniz sunucularımıza gönderilmez. Otomatik girişi açarsanız bilgileriniz şifrelenerek yalnızca kendi bilgisayarınızda saklanır."
      },
      {
        q: "Hasta bilgileri güvende mi?",
        a: "Evet. RaporinAI KVKK'ya uygun çalışır. Reçeteler Medula'dan aktarılırken hastanın TC kimlik numarası ve tam adı ile doktorun adı eczanenizin bilgisayarında ayıklanır, sunucularımıza gönderilmez. Analiz tanı, ilaç, doz ve rapor bilgileriyle yapılır."
      },
      {
        q: "Verilerim nerede saklanıyor?",
        a: "Türkiye'de. Eczane hesabınız, reçete ve analiz kayıtlarınız Türkiye'deki sunucularda saklanır. Hastanın tam adı yalnızca reçetenin aktarıldığı bilgisayarda, şifreli olarak durur."
      }
    ]
  },
  {
    category: "Paket ve Kredi",
    questions: [
      {
        q: "Ücretsiz deneyebilir miyim?",
        a: "Evet. Kayıt olan her eczaneye kredi kartı istemeden hoş geldin kredisi tanımlanır. Bu krediyle kendi reçetelerinizi analiz ederek RaporinAI'yi deneyebilirsiniz; otomatik ücret alınmaz."
      },
      {
        q: "Kredi nedir, ne zaman harcanır?",
        a: "Başarıyla analiz edilen her reçete 1 kredi harcar; reçetedeki raporlu ilaçların hepsi bu krediyle analiz edilir. Aynı reçete tekrar analiz edilirse kredi harcanmaz. Raporsuz reçetelerin kontrolü kredilerinizden düşmez. Medula'dan reçete aktarmak ücretsizdir. Analiz başarısız olursa krediniz iade edilir."
      },
      {
        q: "Kredim biterse ne olur?",
        a: "Yeni analiz başlatılamaz ama aktardığınız reçeteler ve sonuçlarınız silinmez. Hesabım'dan paket seçebilir, paketinizi yükseltebilir ya da ek kredi alabilirsiniz; krediniz hemen yüklenir."
      },
      {
        q: "Aboneliğimi iptal edebilir miyim?",
        a: "Evet, taahhüt yok. Hesabım > Paketim'den istediğiniz an iptal edebilirsiniz. Paketinizi dönem sonuna kadar kullanmaya devam edersiniz, sonrasında ücret alınmaz."
      }
    ]
  }
];

/**
 * Fiyat sorularını güncel katalogdan üretip "Paket ve Kredi" grubunun başına ekler (görünür SSS ve FAQPage aynı).
 * @param facts pricingFacts(catalog) sonucu
 */
export function withPricingFaqs(faqs, facts) {
  const pricing = [{ q: "RaporinAI'nin fiyatı ne kadar?", a: facts.summary }];
  const unlimited = facts.featured?.unlimited && facts.featured.yearly ? facts.featured : null;
  if (unlimited) {
    pricing.push({
      q: `${unlimited.name} paket gerçekten sınırsız mı?`,
      a: unlimited.fairUseCap
        ? `${unlimited.name} pakette kredi saymanız gerekmez; adil kullanım sınırı ayda ${unlimited.fairUseCap.toLocaleString("tr-TR")} reçetedir. Yoğun eczaneler için en uygun pakettir.`
        : `Evet. ${unlimited.name} pakette reçete sınırı yoktur, kredi saymanız gerekmez; dönemin bütün raporlu reçetelerini istediğiniz kadar analiz edebilirsiniz. Yoğun eczaneler için en uygun pakettir.`,
    });
  }
  return faqs.map((group) =>
    group.category === "Paket ve Kredi" ? { ...group, questions: [...pricing, ...group.questions] } : group
  );
}
