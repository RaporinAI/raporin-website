import Image from "next/image";
import Link from "next/link";
import { blogPosts } from "../lib/blogPosts";

const BASE_URL = "https://raporin.com";

// Yazı içinde kullanılan ortak metin stilleri.
export const blogStyles = {
  h2: "text-2xl font-bold text-gray-900 mt-12 mb-4",
  h3: "text-xl font-semibold text-gray-900 mt-8 mb-3",
  list: "list-disc pl-6 space-y-2",
  steps: "list-decimal pl-6 space-y-4",
  link: "text-teal-700 font-medium underline underline-offset-2 hover:text-teal-900",
  th: "px-4 py-3 text-left font-semibold text-gray-900",
  td: "px-4 py-3 align-top text-gray-700",
};

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug);
}

/** Başlık, görsel ve tarih blogPosts'tan gelir; yazı dosyası yalnızca arama açıklamasını ve anahtar kelimeleri verir. */
export function buildBlogMetadata(post, { description, keywords }) {
  const url = `${BASE_URL}/blog/${post.slug}`;
  const images = [{ url: post.image, width: 1672, height: 941, alt: post.title }];
  return {
    title: post.title,
    description,
    keywords,
    alternates: { canonical: url, languages: {} },
    openGraph: {
      title: `${post.title} | RaporinAI Blog`,
      description,
      url,
      siteName: "RaporinAI",
      locale: "tr_TR",
      type: "article",
      publishedTime: post.publishedAt,
      images,
    },
    twitter: { card: "summary_large_image", title: post.title, description, images: [post.image] },
  };
}

/** Yazı içi ekran görüntüsü. Görseller örnek veriyle üretilir; gerçek hasta ya da reçete bilgisi içermez. */
export function BlogFigure({ src, alt, width, height, caption }) {
  return (
    <figure className="!my-8">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 640px) 100vw, 560px"
        className="mx-auto h-auto w-full max-w-[560px] rounded-2xl border border-gray-200 shadow-lg shadow-teal-900/5"
      />
      <figcaption className="mx-auto mt-3 max-w-[560px] text-center text-sm leading-relaxed text-gray-500">{caption}</figcaption>
    </figure>
  );
}

/** Blog yazısı düzeni: başlık, kısa cevap, içerik, görünür SSS (FAQPage aynı veriden) ve kayıt çağrısı. */
export default function BlogArticle({ post, description, answer, faq, cta, children }) {
  const url = `${BASE_URL}/blog/${post.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        inLanguage: "tr-TR",
        mainEntityOfPage: url,
        image: `${BASE_URL}${post.image}`,
        author: { "@type": "Organization", name: "RaporinAI", url: BASE_URL },
        publisher: { "@id": `${BASE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <main className="pt-32 pb-20 bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <article className="max-w-3xl mx-auto px-6">
        <header className="mb-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-sm font-semibold rounded-full">{post.category}</span>
            <time dateTime={post.publishedAt} className="text-gray-500 text-sm">{post.date}</time>
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight text-balance">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-3">
            <div aria-hidden="true" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl">💊</div>
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-900">RaporinAI Ekibi</p>
              <p className="text-xs text-gray-500">Eczacılık & Teknoloji Editörleri</p>
            </div>
          </div>
        </header>

        <div className="text-lg leading-relaxed text-gray-700 space-y-5">
          <div className="rounded-2xl border border-teal-100 bg-teal-50/60 p-6">
            <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Kısa cevap</p>
            <p className="mt-2 text-gray-800">{answer}</p>
          </div>

          {children}

          <h2 className={blogStyles.h2}>Sıkça sorulan sorular</h2>
          <dl className="divide-y divide-gray-100 border-y border-gray-100">
            {faq.map((item) => (
              <div key={item.q} className="py-5">
                <dt className="font-semibold text-gray-900">{item.q}</dt>
                <dd className="mt-2 text-base leading-relaxed text-gray-600">{item.a}</dd>
              </div>
            ))}
          </dl>

          <div className="bg-teal-50 border-l-4 border-teal-500 p-6 !mt-10 rounded-r-lg">
            <h2 className="text-lg font-bold text-teal-800 mb-2">{cta.title}</h2>
            <p className="text-teal-700 mb-4 text-base">{cta.body}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link href="/kayit" className="inline-block bg-teal-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-teal-700 transition-colors">
                Ücretsiz Başlayın
              </Link>
              <Link href="/fiyatlandirma" className="text-base font-medium text-teal-800 underline underline-offset-2">
                Fiyatları görün
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
          <Link href="/blog" className="text-teal-600 font-medium hover:underline">← Tüm Yazılar</Link>
        </div>
      </article>
    </main>
  );
}
