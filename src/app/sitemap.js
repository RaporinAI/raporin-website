import { blogPosts } from "../lib/blogPosts";
import { DATA_SECURITY_UPDATED_AT } from "../lib/productFacts";
import { solutionSlugs, solutionPages } from "../lib/solutionPages";

const baseUrl = "https://raporin.com";

// Statik sayfalar. Yeni bir sayfa eklendiğinde buraya da eklenmelidir.
const staticRoutes = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/fiyatlandirma", changeFrequency: "weekly", priority: 0.9 },
  { path: "/veri-guvenligi", updatedAt: DATA_SECURITY_UPDATED_AT, changeFrequency: "monthly", priority: 0.8 },
  { path: "/kayit", changeFrequency: "monthly", priority: 0.9 },
  { path: "/hakkimizda", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/referanslar", changeFrequency: "monthly", priority: 0.7 },
  { path: "/gizlilik-politikasi", changeFrequency: "yearly", priority: 0.4 },
  { path: "/kvkk", changeFrequency: "yearly", priority: 0.4 },
  { path: "/kvkk/kullanim-kosullari-ve-uyelik-sozlesmesi", changeFrequency: "yearly", priority: 0.4 },
  { path: "/kvkk/eczaneler-icin-aydinlatma-metni", changeFrequency: "yearly", priority: 0.4 },
  { path: "/kvkk/mesafeli-satis-sozlesmesi", changeFrequency: "yearly", priority: 0.4 },
  { path: "/kvkk/on-bilgilendirme-formu", changeFrequency: "yearly", priority: 0.4 },
  { path: "/kvkk/teslimat-ve-iade-sartlari", changeFrequency: "yearly", priority: 0.4 },
  { path: "/kvkk/uygulama-cerez-aydinlatma-metni", changeFrequency: "yearly", priority: 0.3 },
  { path: "/kvkk/cerez-politikasi", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap() {
  const pages = staticRoutes.map(({ path, updatedAt, changeFrequency, priority }) => ({
    url: `${baseUrl}${path}`,
    ...(updatedAt ? { lastModified: new Date(updatedAt) } : {}),
    changeFrequency,
    priority,
  }));

  const solutions = solutionSlugs.map((slug) => ({
    url: `${baseUrl}/${slug}`,
    ...(solutionPages[slug].updatedAt ? { lastModified: new Date(solutionPages[slug].updatedAt) } : {}),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const posts = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    ...(post.updatedAt || post.publishedAt ? { lastModified: new Date(post.updatedAt || post.publishedAt) } : {}),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...solutions, ...posts];
}
