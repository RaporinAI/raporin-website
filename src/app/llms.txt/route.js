import { PHARMACY_COUNT, product, securityFacts, SITE_URL } from "../../lib/productFacts";
import { solutionPages } from "../../lib/solutionPages";
import { getPublicCatalog } from "../../lib/billing/publicCatalog";
import { pricingFacts } from "../../lib/billing/pricingFacts";

// Fiyatlar admin panelden değiştiği için dosya en geç 5 dakikada bir güncel katalogla yeniden üretilir.
export const revalidate = 300;

// İsteğe bağlı keşif dosyasıdır; görünür ürün içeriğinin yerine geçmez. Buradaki her bilgi sitede de görünür.
export async function GET() {
  const facts = pricingFacts(await getPublicCatalog());
  const text = [
    `# ${product.name}`,
    "",
    `> ${product.description} ${PHARMACY_COUNT} eczane RaporinAI kullanıyor.`,
    "",
    "## Ürün bilgileri",
    "",
    ...product.facts.map(({ label, value }) => `- ${label}: ${value}`),
    "",
    product.limitation,
    "",
    `## Fiyatlar (KDV hariç, ${facts.updated} itibarıyla)`,
    "",
    ...facts.lines.map((line) => `- ${line}`),
    `- Güncel fiyat sayfası: ${SITE_URL}/fiyatlandirma`,
    "",
    "## KVKK ve veri güvenliği",
    "",
    ...securityFacts.map(({ title, body }) => `- ${title}: ${body}`),
    `- [Hangi bilgi eczanede kalır, hangisi analize gider](${SITE_URL}/veri-guvenligi)`,
    "",
    "## Çözümler",
    "",
    ...Object.values(solutionPages).map((page) => `- [${page.navLabel}](${SITE_URL}/${page.slug}): ${page.description}`),
    "",
    "## Resmi bağlantılar",
    "",
    `- [Fiyatlandırma](${SITE_URL}/fiyatlandirma): Yıllık ve aylık paketler, reçete başı maliyet, ücretsiz deneme kredisi`,
    `- [Ücretsiz hesap oluşturun](${SITE_URL}/kayit): Windows uygulaması giriş yaptıktan sonra Hesabım > Genel bakış bölümünden indirilir`,
    `- [RaporinAI hakkında](${SITE_URL}/hakkimizda)`,
    `- [Haberler ve duyurular](${SITE_URL}/referanslar)`,
    `- [Sıkça sorulan sorular](${SITE_URL}/#sss)`,
    `- [KVKK ve hukuki metinler](${SITE_URL}/kvkk)`,
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
