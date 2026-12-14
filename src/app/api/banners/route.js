import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ACCESS_COOKIE, REFRESH_COOKIE, backendFetch, callAsUser, setSessionCookies } from "../../../lib/auth/session";

// Sitenin üstündeki duyuru bandı (admin panel → Banner ve Reklamlar). Fiyat kataloğu gibi sitenin kendi alan adından
// servis edilir. Oturum açıksa bantlar eczaneye göre alınır (backend satın alma durumuna ve pakete göre süzer);
// oturum yoksa ya da geçersizse herkese açık bantlar. Backend'e ulaşılamazsa boş liste döner: bant sayfayı
// hiçbir zaman bozmaz. Backend sonucu 30 sn önbellekte tutar; tarayıcı da bir dakika paylaşır (lib/banners.js).
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "no-store" };
const QUERY = "?channel=WEBSITE";

const empty = () => NextResponse.json({ serverTime: new Date().toISOString(), banners: [] }, { headers: NO_STORE });

/** null: oturum yok ya da geçersiz (ziyaretçi sayılır); { ok: false }: oturum var ama backend cevap vermedi. */
async function personalBanners() {
  const store = await cookies();
  if (!store.get(ACCESS_COOKIE)?.value && !store.get(REFRESH_COOKIE)?.value) return null;
  try {
    const call = await callAsUser((accessToken) => backendFetch(`/api/banners${QUERY}`, { accessToken }));
    if (!call) return null;
    if (!call.result.ok) return { ok: false };
    return { ok: true, body: await call.result.json(), refreshedAccessToken: call.refreshedAccessToken };
  } catch {
    return { ok: false };
  }
}

function normalize(body) {
  return {
    serverTime: body?.serverTime ?? new Date().toISOString(),
    banners: Array.isArray(body?.banners) ? body.banners : [],
  };
}

export async function GET() {
  const personal = await personalBanners();
  if (personal) {
    // Giriş yapmış eczaneye herkese açık banda düşülmez: satın almış eczaneye satın alma çağrısı gösterilmesin.
    if (!personal.ok) return empty();
    const response = NextResponse.json(normalize(personal.body), { headers: NO_STORE });
    if (personal.refreshedAccessToken) setSessionCookies(response, { accessToken: personal.refreshedAccessToken });
    return response;
  }
  try {
    const response = await backendFetch(`/api/public/banners${QUERY}`);
    if (!response.ok) return empty();
    return NextResponse.json(normalize(await response.json()), { headers: NO_STORE });
  } catch {
    return empty();
  }
}
