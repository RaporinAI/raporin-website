import Link from "next/link";
import BlogArticle, { BlogFigure, blogStyles as s, buildBlogMetadata, getBlogPost } from "../../../components/BlogArticle";

const post = getBlogPost("yapay-zeka-recete-rapor-kontrol-programi-nasil-calisir");
const DESCRIPTION =
  "Yapay zeka destekli reçete ve rapor kontrol programları nasıl çalışır? Medula aktarımı, raporun okunması, SUT kontrolü ve sonuç, örnekle anlatım.";

export const metadata = buildBlogMetadata(post, {
  description: DESCRIPTION,
  keywords: ["yapay zeka reçete kontrol", "yapay zeka rapor kontrol programı", "yapay zeka destekli eczane programı", "SUT kontrolü", "Medula rapor kontrol"],
});

const ANSWER =
  "Yapay zeka destekli reçete ve rapor kontrol programları, reçete ve rapor bilgilerini Medula'dan alır, rapordaki serbest metni yapay zeka ile okur, bu bilgileri ilacın SUT koşullarıyla karşılaştırır ve her ilaç için uygun, dikkat ya da uygun değil sonucunu gerekçesiyle gösterir. Son kararı eczacı verir.";

const FAQ = [
  {
    q: "Yapay zeka reçete kontrolünde hata yapar mı?",
    a: "Yapabilir. Eksik ya da farklı anlamlara gelebilecek yazılmış raporlar yanlış yorumlanabilir. Bu yüzden sonucun gerekçesini göstermesi ve son kararın eczacıda kalması gerekir.",
  },
  {
    q: "Reçetemi ChatGPT gibi bir sohbet botuna sorsam olmaz mı?",
    a: "Önerilmez. Genel sohbet botları Medula'ya bağlı değildir, SUT'un güncel hâlini kullandıkları garanti edilemez ve reçetedeki hasta bilgilerini bu araçlara yapıştırmak KVKK açısından risklidir.",
  },
  {
    q: "Raporsuz reçeteler de yapay zeka ile kontrol edilebilir mi?",
    a: "Evet, ama her programda bu kapsam yoktur. RaporinAI A, B ve C grubu reçetelerdeki raporsuz ilaçları da SUT'un raporsuz yazım kurallarına göre (tanı, hekim branşı, kutu sayısı gibi) kontrol eder.",
  },
  {
    q: "Kontrol ne kadar sürer?",
    a: "Tek bir ilacın analizi saniyeler içinde tamamlanır. Toplu analizin süresi dönemdeki ilaç sayısına bağlıdır; analiz arka planda ilerlerken programı kullanmaya devam edebilirsiniz.",
  },
  {
    q: "Yapay zeka eczacının yerini alır mı?",
    a: "Hayır. Program çok sayıda reçete içinden dikkat gerektirenleri öne çıkarır. Hastayı, reçeteyi ve gerekçeyi birlikte değerlendirip karar veren eczacıdır.",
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
        title: "Kendi reçetelerinizde görün",
        body: "RaporinAI'yi kurun, Medula'dan reçetelerinizi aktarın ve sonuçların gerekçelerini inceleyin. Kayıt için kredi kartı gerekmez.",
      }}
    >
      <p>
        “Yapay zeka destekli” ifadesi artık hemen her yazılımın tanıtımında geçiyor. Bir eczacı için asıl soru şu: Bu program reçeteme bakarken gerçekte ne yapıyor
        ve sonucuna ne kadar güvenebilirim? Bu yazıda süreci adım adım, bir örnekle anlatıyoruz.
      </p>

      <h2 className={s.h2}>Neden yalnızca yapay zeka ya da yalnızca kural yetmez?</h2>
      <p>
        Reçete kontrolünün iki farklı zorluğu var. Birincisi <strong>okumak</strong>: Raporlardaki açıklamalar serbest metindir. Aynı bilgi bir raporda
        “LDL: 165 mg/dL”, diğerinde uzun bir cümlenin içinde geçebilir. İkincisi <strong>uygulamak</strong>: Okunan bilginin ilacın SUT koşullarını karşılayıp karşılamadığına bakmak.
      </p>
      <ul className={s.list}>
        <li><strong>Yalnızca kurallarla çalışan program</strong> tarih ve kod gibi düzenli alanlarda başarılıdır, serbest metni anlamakta zorlanır.</li>
        <li><strong>Yalnızca yapay zekaya soran program</strong> metni okur, ancak dayandığı kural belli değilse sonucunu doğrulamak zordur.</li>
        <li><strong>İkisini birleştiren program</strong> metni yapay zeka ile okur, sonucu ilacın SUT koşullarına göre kriter kriter verir.</li>
      </ul>

      <h2 className={s.h2}>Kontrol süreci adım adım</h2>

      <h3 className={s.h3}>1. Reçete ve rapor Medula&apos;dan alınır</h3>
      <p>
        Eczacı uygulamanın içinden Medula&apos;ya giriş yapar, fatura türünü ve dönemi seçer. Reçetedeki ilaçlar, dozlar, tanılar ve bağlı raporlar programa
        {" "}<Link href="/medula-rapor-kontrol" className={s.link}>aktarılır</Link>. Elle veri girişi gerekmez.
      </p>

      <h3 className={s.h3}>2. Kimlik bilgileri ayrılır</h3>
      <p>
        Bir ilacın SUT&apos;a uygunluğunu değerlendirmek için hastanın adına ya da TC kimlik numarasına ihtiyaç yoktur. İyi tasarlanmış bir program bu bilgileri analize katmaz.
        RaporinAI&apos;de hastanın TC kimlik numarası, tam adı ve rapor numarası sunuculara gönderilmez;
        {" "}<Link href="/veri-guvenligi" className={s.link}>hangi bilginin eczanede kaldığını</Link> ayrıca anlattık.
      </p>

      <h3 className={s.h3}>3. Yapay zeka raporu okur</h3>
      <p>Rapor metninden kontrol için gereken bilgiler çıkarılır. İlaca göre değişmekle birlikte bunlar genellikle şunlardır:</p>
      <ul className={s.list}>
        <li>Tanılar ve ICD kodları,</li>
        <li>Raporun başlangıç ve bitiş tarihi,</li>
        <li>Raporu düzenleyen hekimin branşı,</li>
        <li>Etkin madde ve kullanım dozu,</li>
        <li>Laboratuvar değerleri ve ölçüm tarihleri,</li>
        <li>Daha önce kullanılan tedaviler.</li>
      </ul>

      <h3 className={s.h3}>4. Bilgiler SUT koşullarıyla karşılaştırılır</h3>
      <p>
        Her ilacın <Link href="/sut-kontrol-programi" className={s.link}>SUT&apos;taki koşulları</Link> farklıdır. Program, okunan bilgileri o ilaca ait koşullarla tek tek karşılaştırır.
        Raporsuz ilaçlarda ise raporsuz yazım kurallarına bakılır: tanı, reçeteyi yazan hekimin branşı, kutu sayısı ve birlikte kullanım gibi.
      </p>

      <h3 className={s.h3}>5. Reçetedeki doz rapordaki dozla karşılaştırılır</h3>
      <p>
        Rapor geçerli olsa bile reçetedeki miktar raporda izin verilen dozu aşabilir. Program iki dozu aynı birime çevirip karşılaştırır ve aşım varsa gösterir.
      </p>

      <h3 className={s.h3}>6. Sonuç gerekçesiyle gösterilir</h3>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="w-full min-w-[520px] text-base">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className={s.th}>Sonuç</th>
              <th scope="col" className={s.th}>Ne anlama gelir?</th>
              <th scope="col" className={s.th}>Eczacı ne yapar?</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            <tr>
              <th scope="row" className={`${s.td} text-left font-semibold text-emerald-700`}>Uygun</th>
              <td className={s.td}>Kontrol edilen koşullarda sorun görülmedi.</td>
              <td className={s.td}>Olağan akışına devam eder.</td>
            </tr>
            <tr>
              <th scope="row" className={`${s.td} text-left font-semibold text-amber-700`}>Dikkat</th>
              <td className={s.td}>Bir bilgi eksik, belirsiz ya da ayrıca doğrulanmalı.</td>
              <td className={s.td}>Gerekçeyi okur, raporu kendisi kontrol eder.</td>
            </tr>
            <tr>
              <th scope="row" className={`${s.td} text-left font-semibold text-red-700`}>Uygun değil</th>
              <td className={s.td}>En az bir SUT koşulu karşılanmıyor görünüyor.</td>
              <td className={s.td}>Faturalandırmadan önce düzeltme yolunu değerlendirir.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>Aşağıdaki örnekte beş rapor kriterinin dördü karşılanıyor. Sorun, raporu düzenleyen hekimin branşında:</p>
      <BlogFigure
        src="/blog/rapor-kriterleri.png"
        width={801}
        height={525}
        alt="RaporinAI rapor kriterleri: rapor süresi, tanı, standart tedavi ve eGFR karşılanıyor, raporu düzenleyen hekimin branşı karşılanmıyor"
        caption="RaporinAI'de kriter kriter sonuç. Görsel örnek veriyle hazırlandı."
      />

      <h2 className={s.h2}>Örnek: Statin raporunda LDL tarihi</h2>
      <p>
        Diyabet tanılı bir hastanın atorvastatin raporunu düşünün. LDL değeri yeterince yüksek, raporu iç hastalıkları uzmanı yazmış. İlk bakışta her şey yolunda.
      </p>
      <p>Rapor 7 Şubat 2025 tarihli, LDL ölçümü ise 14 Ocak 2024&apos;te yapılmış. Program sonucu şöyle ayırır:</p>
      <ul className={s.list}>
        <li><strong>Karşılanan:</strong> Tanı, LDL düzeyi ve hekim branşı.</li>
        <li><strong>Karşılanmayan:</strong> Tetkik tarihi. SUT 4.2.28.A maddesi, tetkikin rapordan önceki son 6 ay içinde yapılmasını arar; burada yaklaşık 13 ay geçmiş.</li>
      </ul>
      <p>
        Gözle kontrolde LDL değerine bakıp geçmek kolaydır, tarih farkı gözden kaçar. Programın faydası tam burada ortaya çıkar: Eczacıya “bu rapor uygun değil” demekle kalmaz,
        <strong> hangi satıra bakması gerektiğini</strong> gösterir.
      </p>

      <h2 className={s.h2}>Kontrol ne zaman yapılır?</h2>
      <ul className={s.list}>
        <li><strong>Canlı takip:</strong> Eczane programınızdan ya da Medula&apos;dan kaydettiğiniz reçete <Link href="/canli-takip" className={s.link}>arka planda kontrol edilir</Link>, sorun varsa uyarı açılır.</li>
        <li><strong>Tek reçete:</strong> Tereddüt ettiğiniz bir reçeteyi <Link href="/recete-kontrol-programi" className={s.link}>o anda analiz edersiniz</Link>.</li>
        <li><strong>Toplu analiz:</strong> Fatura döneminin tamamı <Link href="/toplu-recete-kontrolu" className={s.link}>tek seferde kontrol edilir</Link>, yalnızca sorunlu olanlara bakarsınız.</li>
      </ul>

      <BlogFigure
        src="/blog/canli-takip-uyarisi.png"
        width={850}
        height={650}
        alt="RaporinAI canlı takip uyarısı: bir ilaç SUT şartlarını sağlamıyor, gerekçesi ve Detayı gör düğmesi"
        caption="Canlı takip uyarısı: Reçete kaydedildikten sonra ekranın kenarında açılır. Görsel örnek veriyle hazırlandı."
      />

      <h2 className={s.h2}>Yapay zekanın sınırları nelerdir?</h2>
      <p>Bu programları doğru kullanmak için neyi yapamadıklarını da bilmek gerekir:</p>
      <ul className={s.list}>
        <li>Raporda ya da reçetede yazmayan bir bilgiyi bilemez.</li>
        <li>Eksik veya çelişkili yazılmış bir metni yanlış yorumlayabilir.</li>
        <li>SGK&apos;nın ödeme kararını garanti edemez.</li>
        <li>Hekimin klinik kararının ya da eczacının değerlendirmesinin yerine geçmez.</li>
      </ul>
      <p>
        Bu nedenle programın güvenilirliğini yalnızca sonuca bakarak değil, <strong>gerekçesini doğrulayabildiğiniz ölçüde</strong> değerlendirin.
      </p>

      <h2 className={s.h2}>Özet</h2>
      <p>
        Yapay zeka destekli kontrol; okuma işini yapay zekaya, uygunluk ölçütünü SUT&apos;a, kararı ise eczacıya bırakan bir iş bölümüdür. Doğru kurulduğunda yüzlerce reçeteyi
        tek tek açmak yerine dikkat gerektirenlere odaklanmanızı sağlar.
      </p>
      <p>
        Program karşılaştırıyorsanız{" "}
        <Link href="/blog/en-iyi-eczane-recete-kontrol-programi-nasil-secilir" className={s.link}>en iyi eczane reçete kontrol programı nasıl seçilir</Link>
        {" "}yazımızdaki 8 kriteri ve deneme planını kullanabilirsiniz.
      </p>
    </BlogArticle>
  );
}
