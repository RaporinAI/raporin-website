import Link from "next/link";
import BlogArticle, { BlogFigure, blogStyles as s, buildBlogMetadata, getBlogPost } from "../../../components/BlogArticle";

const post = getBlogPost("en-iyi-eczane-recete-kontrol-programi-nasil-secilir");
const DESCRIPTION =
  "En iyi eczane reçete kontrol programı nasıl seçilir? Kapsam, gerekçeli sonuç, Medula uyumu, SUT, KVKK ve fiyat için 8 kriter ve deneme planı.";

export const metadata = buildBlogMetadata(post, {
  description: DESCRIPTION,
  keywords: ["en iyi eczane reçete kontrol programı", "eczane reçete kontrol programı", "eczane rapor kontrol programı", "SUT kontrol programı", "Medula reçete kontrol"],
});

const ANSWER =
  "En iyi eczane reçete kontrol programı; A, B ve C grubu reçeteleri raporlu ve raporsuz ilaçlarıyla kontrol eden, her sonucun gerekçesini SUT kriteriyle gösteren, hem reçete kaydedilirken hem dönem sonunda çalışan ve hasta verisini koruyan programdır. Karar vermeden önce programı kendi reçetelerinizle deneyin.";

const CHECKS = [
  ["Hangi reçeteleri kontrol ediyor?", "Yalnızca raporlu ilaçlara bakan program, raporsuz reçetelerdeki riski göstermez.", "A, B ve C grubu; raporlu ve raporsuz ilaçlar"],
  ["Sonucun nedenini gösteriyor mu?", "Gerekçesiz “uygun değil” sonucu size yeniden araştırma yaptırır.", "Uygun, dikkat ya da uygun değil sonucu, kriter kriter gerekçesiyle"],
  ["Ne zaman kontrol ediyor?", "Hasta eczanedeyken bulunan hatayı düzeltmek daha kolaydır.", "Canlı takip, tek reçete ve dönem bazında toplu analiz"],
  ["Otomasyon programımla çalışır mı?", "Program değiştirmek ekibin düzenini bozar.", "Eczane otomasyon programından bağımsız; reçeteyi Medula'dan okur"],
  ["SUT değişince ne oluyor?", "Eski kurala göre yapılan kontrol yanıltır.", "Kural güncellemeleri uygulama tarafında yapılır"],
  ["Hasta verisi ne oluyor?", "Sağlık verisi özel nitelikli kişisel veridir.", "Hasta TC'si, adı soyadı ve rapor numarası sunuculara gönderilmez"],
  ["Toplam maliyet ne?", "Kredi, bilgisayar ve kullanıcı ücretleri faturayı değiştirir.", "Kredili ve sınırsız paketler; bilgisayar ve kullanıcı için ek ücret yok"],
];

const FAQ = [
  {
    q: "En iyi eczane reçete kontrol programı hangisi?",
    a: "Her eczane için tek bir doğru cevap yoktur. Reçete sayınıza, raporlu ve raporsuz reçete dağılımınıza ve çalışma düzeninize göre değişir. Programları aynı reçetelerle deneyip bulunan hataları, gerekçelerin açıklığını ve toplam maliyeti karşılaştırmak en sağlıklı yoldur.",
  },
  {
    q: "Reçete kontrol programı SGK kesintisini tamamen önler mi?",
    a: "Hayır. Program, SUT kriterlerinden görülebilen uyumsuzlukları faturalandırmadan önce göstererek riski azaltmaya yardımcı olur. Ödeme ve kesinti kararı SGK'ya, son değerlendirme eczacıya aittir.",
  },
  {
    q: "Reçete kontrol programı ile eczane otomasyon programı aynı şey mi?",
    a: "Hayır. Otomasyon programı stok, satış ve reçete kaydı gibi günlük işleri yürütür. Reçete kontrol programı ise kaydedilen reçetenin SUT kurallarına ve rapora uygunluğunu denetler. İkisi birlikte kullanılabilir.",
  },
  {
    q: "RaporinAI'yi satın almadan deneyebilir miyim?",
    a: "Evet. Kayıt olan eczanelere kredi kartı istemeden hoş geldin kredisi tanımlanır. Bu krediyle kendi reçetelerinizi analiz edebilirsiniz.",
  },
];

export default function Page() {
  return (
    <BlogArticle
      post={post}
      description={DESCRIPTION}
      answer={ANSWER}
      faq={FAQ}
      cta={{
        title: "Bu listeyi RaporinAI ile deneyin",
        body: "Medula'dan bir döneminizi aktarın, reçetelerinizi analiz edin ve sonuçları kendi kontrolünüzle karşılaştırın. Kayıt için kredi kartı gerekmez.",
      }}
    >
      <p>
        Eczaneler için reçete ve rapor kontrolü yapan programların sayısı artıyor. Tanıtımlarına bakınca çoğu birbirine benziyor:
        yapay zeka, Medula entegrasyonu, SUT uyumu. Fark, programın sizin reçetelerinizde neyi yakaladığında ve bunu nasıl açıkladığında ortaya çıkıyor.
      </p>
      <p className="text-base text-gray-500">
        Bu yazıyı RaporinAI&apos;yi geliştiren ekip hazırladı. Bu yüzden tek bir programı “en iyi” ilan etmek yerine, RaporinAI dahil her programa
        sorabileceğiniz soruları yazdık.
      </p>

      <h2 className={s.h2}>Reçete kontrol programı seçerken bakılacak 8 kriter</h2>

      <h3 className={s.h3}>1. Hangi reçeteleri ve ilaçları kapsıyor?</h3>
      <p>
        İlk soru bu olmalı. Bazı programlar yalnızca raporlu ilaçları kontrol eder. Oysa raporsuz yazılan bir ilaç da tanı, hekim branşı ya da
        kutu sınırı yüzünden SUT&apos;a uymayabilir. A, B ve C grubu reçetelerin hepsinin, raporlu ve raporsuz ilaçlarıyla kontrol edilip edilmediğini sorun.
      </p>

      <h3 className={s.h3}>2. Sonucun gerekçesini gösteriyor mu?</h3>
      <p>
        “Uygun değil” tek başına işinize yaramaz. Hangi SUT koşulunun, hangi bilgi yüzünden karşılanmadığını görmelisiniz. Gerekçe açıksa
        birkaç saniyede doğrular, gerekirse hekime ya da hastaya ne söyleyeceğinizi bilirsiniz. Gerekçe yoksa kontrolü baştan siz yaparsınız.
      </p>
      <BlogFigure
        src="/blog/raporsuz-sonuc.png"
        width={801}
        height={850}
        alt="RaporinAI'de raporsuz bir ilacın uygun değil sonucu: 30 günlük tedavi için 2 kutu yeterliyken 4 kutu verilmiş"
        caption="RaporinAI'de raporsuz bir ilacın sonucu: Sorun, tek cümlelik gerekçesiyle görünüyor. Görsel örnek veriyle hazırlandı."
      />

      <h3 className={s.h3}>3. Kontrolü ne zaman yapıyor?</h3>
      <p>İki ayrı ihtiyaç var ve iyi bir program ikisini de karşılar:</p>
      <ul className={s.list}>
        <li><strong>Reçete karşılanırken:</strong> Hasta hâlâ eczanedeyken bulunan hata çoğu zaman düzeltilebilir. <Link href="/canli-takip" className={s.link}>Canlı takip</Link> bu kontrolü kendiliğinden yapar.</li>
        <li><strong>Fatura döneminden önce:</strong> Dönemin tamamı <Link href="/toplu-recete-kontrolu" className={s.link}>toplu olarak kontrol edilir</Link>, gözden kaçanlar yakalanır.</li>
      </ul>

      <h3 className={s.h3}>4. Medula ve otomasyon programınızla uyumlu mu?</h3>
      <p>
        Bilgileri elle girmeniz gerekiyorsa program yoğun bir günde kullanılmaz. Reçete ve rapor bilgilerinin
        {" "}<Link href="/medula-rapor-kontrol" className={s.link}>Medula&apos;dan aktarılması</Link> ve mevcut eczane otomasyon programınızı değiştirmenizin gerekmemesi önemlidir.
      </p>

      <h3 className={s.h3}>5. SUT değişikliklerini kim takip ediyor?</h3>
      <p>
        <Link href="/sut-kontrol-programi" className={s.link}>SUT kuralları</Link> düzenli olarak değişir. Güncellemenin nasıl yapıldığını, sizin bir işlem yapmanızın
        gerekip gerekmediğini ve yeni bir kuralın programa nasıl yansıdığını sorun.
      </p>

      <h3 className={s.h3}>6. Hasta verisini ve Medula şifrenizi nasıl koruyor?</h3>
      <p>
        Reçete ve raporlar sağlık verisi içerir. Hangi bilginin bilgisayarınızdan çıktığını, nerede ve ne kadar süre saklandığını yazılı olarak görün.
        Medula şifrenizin kime gittiğini de mutlaka sorun. Aydınlatma metni bulunmayan ya da bu sorulara net cevap vermeyen bir programı kullanmayın.
      </p>

      <h3 className={s.h3}>7. Gerçek maliyeti ne kadar?</h3>
      <p>
        Aylık fiyatı değil, bir yılda ödeyeceğiniz toplamı karşılaştırın. Kredi sayısını kendi aylık reçete sayınızla, ek bilgisayar ve kullanıcı ücretlerini,
        KDV&apos;yi, taahhüt şartını ve kullanılmayan kredinin devredip devretmediğini hesaba katın. Reçetesi çok olan eczanelerde sınırsız paket daha ekonomik olabilir.
      </p>

      <h3 className={s.h3}>8. Ekip kullanımı ve destek nasıl?</h3>
      <p>
        Programı yalnızca siz kullanmayacaksınız. Çalışanlara ayrı kullanıcı açılabiliyor mu, not bırakılabiliyor mu, sorun yaşadığınızda gerçek bir kişiye
        ulaşabiliyor musunuz? Deneme sürecinde desteğe bir soru yazıp cevap süresine bakın.
      </p>

      <h2 className={s.h2}>Karşılaştırma tablosu: Programlara ne sormalısınız?</h2>
      <p>Aşağıdaki soruları değerlendirdiğiniz her programa sorun. Son sütunda RaporinAI&apos;nin cevabını bulabilirsiniz.</p>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[640px] text-base">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className={s.th}>Soru</th>
              <th scope="col" className={s.th}>Neden önemli?</th>
              <th scope="col" className={s.th}>RaporinAI</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {CHECKS.map(([question, why, raporin]) => (
              <tr key={question}>
                <th scope="row" className={`${s.td} text-left font-medium text-gray-900`}>{question}</th>
                <td className={s.td}>{why}</td>
                <td className={s.td}>{raporin}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className={s.h2}>Deneme süresini nasıl kullanmalısınız?</h2>
      <p>Tanıtım videosu yerine kendi reçeteleriniz karar versin. Şu beş adım yeterli:</p>
      <ol className={s.steps}>
        <li><strong>Sonucunu bildiğiniz reçeteleri seçin.</strong> Daha önce kesinti almış ya da düzeltmek zorunda kaldığınız reçeteler en iyi testtir.</li>
        <li><strong>Karışık bir örnek hazırlayın.</strong> Raporlu ve raporsuz, sık ve nadir gördüğünüz ilaçlar bir arada olsun.</li>
        <li><strong>İki tür hatayı da sayın.</strong> Programın kaçırdığı sorunları ve gereksiz yere uyardığı uygun reçeteleri ayrı ayrı not edin.</li>
        <li><strong>Gerekçeleri okuyun.</strong> Gösterilen SUT koşulu doğru mu, rapordaki bilgi doğru okunmuş mu?</li>
        <li><strong>Yoğun bir günde kullanın.</strong> Program iş akışınızı yavaşlatıyorsa ekip bir süre sonra kullanmayı bırakır.</li>
      </ol>

      <h2 className={s.h2}>Dikkat etmeniz gereken işaretler</h2>
      <ul className={s.list}>
        <li>“Kesintiyi sıfırlar” ya da “yüzde yüz doğru” gibi garantiler. Ödeme kararını SGK verir; hiçbir yazılım bunu garanti edemez.</li>
        <li>Sonucun nedenini göstermeyen ekranlar.</li>
        <li>Medula şifrenizi telefonla ya da mesajla isteyen satıcılar.</li>
        <li>Toplam ücreti ancak görüşmeden sonra söyleyen fiyat politikaları.</li>
        <li>Kendi reçetelerinizle denemenize izin vermeyen programlar.</li>
      </ul>

      <h2 className={s.h2}>Sonuç</h2>
      <p>
        En iyi program, en uzun özellik listesine sahip olan değil, sizin reçetelerinizdeki riski doğru bulan ve nedenini açıkça anlatandır.
        Kapsamı ve gerekçeyi ilk sıraya koyun, veri güvenliğini yazılı olarak doğrulayın, kararı kendi reçetelerinizle yaptığınız denemeden sonra verin.
      </p>
      <p>
        Bu programların arka planda nasıl karar verdiğini merak ediyorsanız{" "}
        <Link href="/blog/yapay-zeka-recete-rapor-kontrol-programi-nasil-calisir" className={s.link}>yapay zeka destekli kontrol programları nasıl çalışır</Link>
        {" "}yazımızı okuyabilirsiniz.
      </p>
    </BlogArticle>
  );
}
