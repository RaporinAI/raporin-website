# RaporinAI web sitesi — Claude çalışma rehberi

raporin.com: tanıtım ve SEO sayfaları, blog, kayıt ve giriş, hesabım (masaüstü indirme burada), paket satın alma.
GitHub reposu `RaporinAI/raporin-website`; yerel klasör adı `raporin-ai`.
**Tüm sistemin haritası, akışlar, loglar ve ortak kurallar:** `raporin-backend-service/CLAUDE.md` (yerelde `../raporin-backend-service/CLAUDE.md`). Önce onu oku.

## Yapı
- Next.js 16 (App Router), React 19, JavaScript.
- `src/app/…`: sayfalar (ör. `hesabim`, `kayit`, `giris`, SEO sayfaları, `blog`, `en`).
- `src/lib/auth/`: oturum ve backend kimlik çağrıları; `src/lib/billing/`: paket ve ödeme çağrıları.
- `src/lib/download.js`: masaüstü sürümü (`DESKTOP_VERSION`) ve indirme bağlantısı; Hesabım > Genel bakış ve Ekip bölümü bunu okur (ayrı indirme sayfası yok; eski `/indir` adresi `/hesabim`'e yönlenir). **Her masaüstü sürümünde** MSI R2'ye yüklendikten sonra güncellenir ve site dev → prod deploy edilir (masaüstü `CLAUDE.md`, "Sürüm yayınlama").
- `src/lib/pricingPlans.js`: katalog boş gelirse gösterilen statik fiyat yedeği; fiyatlar değişince bunu da güncelle.
- Fiyatlar sayfalarda sunucuda güncel katalogdan çizilir (`src/lib/billing/publicCatalog.js`, `revalidate = 300`); düz metin fiyat özeti (SSS, `/fiyatlandirma`, `llms.txt`, şema) `src/lib/billing/pricingFacts.js` ile üretilir, metne elle fiyat yazılmaz. Eczane sayısı `productFacts.PHARMACY_COUNT`, KVKK vurguları `productFacts.securityFacts`; hangi bilginin eczanede kaldığı ve sunucuya gittiği `privacyFlow` (ana sayfa, `PrivacySection`) ile `dataFlow` (`/veri-guvenligi`) içindedir, masaüstünün gönderdiği alanlar değişince ikisi de güncellenir.
- İngilizce ana sayfa (`/en`) Türkçe ana sayfanın aynısıdır: aynı bileşenler, metinler `t("Türkçe metin")` ile yazılır (`useT`, `src/lib/i18n/`), İngilizcesi `src/lib/i18n/en.js` sözlüğünden gelir. Ana sayfa bileşenlerinde ya da admin paneldeki paket metinlerinde değişiklik olunca sözlüğü de güncelle; karşılığı olmayan metin `/en`'de Türkçe kalır (`scripts/check-geo.py` uyarır). `/en` sayfaları hiçbir zaman indekslenmez (`noindex`, sitemap ve `llms.txt` dışında).
- Ana sayfadaki canlandırmalar (üstteki dizüstü ve "Nasıl Çalışır?"): `src/components/how/`. Ekran görüntüsü değil, masaüstü arayüzünün canlı öğelerle kurulmuş hâli; ekranlar `AppScreens.jsx`, akış ve saniyeler `appScenes.jsx`, saat ve imleç `Player.jsx`. Masaüstü ekranı değişince buradan güncellenir; metinleri İngilizce sözlükte de bulunur.
- SEO ve pazarlama: `SEO-GUIDE.md`, `GEO-GUIDE.md`, `GTM_KURULUM_REHBERI.md`, `src/app/sitemap.js`, `robots.js`, `llms.txt`.

## Duyuru bandı (menünün altındaki şerit)
- Admin panelde yönetilir (backend `/api/public/banners` ve `/api/banners`, `channel=WEBSITE`); site `src/app/api/banners/route.js` ile okur: oturum varsa eczaneye göre süzülmüş bantlar, yoksa herkese açık olanlar; backend'e ulaşılamazsa boş liste. Statik bant metni yok, bant yoksa hiçbir şey çizilmez.
- `src/components/SiteBanner.jsx`, `LayoutWrapper`'dan çizilir: ilk bant, `HOME` yalnızca `/`, `ALL_PAGES` bütün sayfalar. Ödeme sayfaları ve `/en` (menü yok) ile `/giris` (ve `/giris/masaustu`), `/sifremi-unuttum`, `/reset-password`, `/verify-email`'de gösterilmez. Giriş yapmış beta üyesine (katalogda `betaOfferEndsAt`) ana sayfada onun yerine `BetaOfferBanner` çıkar.
- Bant sayfa akışında `sticky top-20` durur, yüksekliğini `--site-banner-h` olarak yazar; yapışık kenar menüleri, bağlantıyla kaydırma (`:target`, `scroll-mt-*`) ve maskot bunu ekler. Yeni yapışık öğe ya da kaydırma payı eklerken aynı değişkeni kullan.
- Geri sayım `src/lib/useCountdown.js` + `src/lib/countdown.js` (beta indirimiyle ortak; 72 saat uyarı, 24 saat acil). Kapatılan bant `localStorage` `rp_banner_dismissed` = `<id>:<aşama>`; aşama ilerleyince yeniden görünür. Tema renkleri admin panel ve masaüstüyle aynıdır.

## Web asistanı (sağ alttaki "RaporinAI Asistan")
- Arayüz `src/components/AssistantChat.jsx` (sağda, ön planda); sol alttaki küçük `WhatsAppButton.jsx` telefonda gizli. WhatsApp kartı yalnızca asistan çözemeyince çıkar: `[[DESTEK]]` kodu, iki kez 👎, limit/hata, 4. sorudan sonra alttaki bağlantı.
- Sunucu: `src/app/api/chat/route.js` → Bedrock Mantle (Frankfurt, `google.gemma-4-26b-a4b`, yedek `gemma-4-31b`, yalnızca `/openai/v1` yolu). Prompt, notlar, model ve anahtar tarayıcıya gitmez; cevap düz metin akışıdır.
- Bilgi: `src/lib/chat/knowledge.js` (kurallar + sitedeki ürün bilgisi ve SSS + canlı katalog + notlar). Notlar admin panel **Web Asistanı** ekranından gelir (backend `/internal/web-assistant/knowledge`, `/api` dışında, `X-Internal-Token`, 60 sn önbellek); ulaşılamazsa `FALLBACK_NOTES`. Kurallar yalnızca kodda.
- Sınırlar `src/lib/chat/limits.js` (bellekte; IP başına dk 6 / gün 40, mesaj 500 karakter, son 8 mesaj, sohbet 20 soru) + paneldeki günlük toplam sınır ve aç/kapa.
- Ortam: `WEB_ASSISTANT_MANTLE_API_KEY`, `WEB_ASSISTANT_INTERNAL_TOKEN` (backend'deki ile aynı), isteğe bağlı `WEB_ASSISTANT_MODEL`, `WEB_ASSISTANT_FALLBACK_MODEL`, `WEB_ASSISTANT_ENABLED=false` (`.env.example`). ECS'te ikisi de task definition `secrets` alanında: Mantle anahtarı AI servisinin secret'ındaki `BEDROCK_MANTLE_API_KEY`, token backend secret'ındaki `WEB_ASSISTANT_INTERNAL_TOKEN` (backend workflow'u GitHub `aws-dev`/`aws-prod` secret'ından yazar; backend her deploy'da secret'ı baştan yazdığı için anahtar workflow'da kalmalı, yoksa web sitesi task'ı açılmaz). Önce backend deploy'u (secret senkronu), sonra web sitesi.
- Loglar (kişisel veri maskeli, IP yerine günlük özet): `[CHAT]`, `[CHAT_LIMIT]`, `[CHAT_ERROR]`, `[CHAT_MODEL_FAILED]`, `[CHAT_KNOWLEDGE_FAILED]`, `[CHAT_FEEDBACK]`. GTM olayları: `assistant_*`, `whatsapp_*` (`source` ile).
- Deneme listesi: `node scripts/chatbot-eval.mjs [site adresi]` (gerçek WhatsApp soruları + kötüye kullanım denemeleri); prompt ya da model değişince çalıştırıp cevapları oku.

## Çalıştırma ve kontrol
- Yerel: backend reposunda `scripts/local-stack.sh up` (web sitesi port 3001).
- Değişiklik sonrası: `npm run lint` ve `npm run build`.

## Deploy
Backend ile aynı: `aws-dev` push → dev (`website-dev`), `aws-dev` → `aws-prod` PR'ı → prod (`prod-website`). `/deploy` skill'ini kullan.
Loglar: `/ecs/raporinai/website-dev`, `/ecs/raporinai-prod/website`.

## Kurallar
- Ödeme, paket, kredi ve hoş geldin kredisiyle ilgili değişikliklerde backend reposundaki billing dokümanları da güncellenir (backend `CLAUDE.md`, "Kurallar").
