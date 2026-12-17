import { BRAND, SITE_URL } from "@/lib/seo/brand";
import { SITE_NAVIGATION_ITEMS } from "@/lib/seo";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export interface IndexNowResult {
  ok: boolean;
  status: number;
  submittedUrls: string[];
  message: string;
}

/**
 * Mengembalikan seluruh URL kanonis utama Craftivation untuk dikirim ke IndexNow.
 */
export function getDefaultIndexNowUrls(): string[] {
  return [
    `${SITE_URL}/`,
    ...SITE_NAVIGATION_ITEMS.map((item) => `${SITE_URL}${item.href}`),
  ];
}

/**
 * Mengirimkan daftar URL baru/diperbarui ke mesin pencari yang mendukung IndexNow
 * (Bing, Yandex, Seznam, Naver). Memerlukan env INDEXNOW_KEY dan file verifikasi
 * `public/<INDEXNOW_KEY>.txt` yang berisi nilai key yang sama.
 */
export async function submitToIndexNow(
  urls: string[] = getDefaultIndexNowUrls()
): Promise<IndexNowResult> {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) {
    return {
      ok: false,
      status: 500,
      submittedUrls: [],
      message: "INDEXNOW_KEY belum dikonfigurasi di environment variables.",
    };
  }

  const normalizedUrls = Array.from(
    new Set(
      urls
        .map((u) => u.trim())
        .filter(Boolean)
        .map((u) => (u.startsWith("http") ? u : `${SITE_URL}${u.startsWith("/") ? u : `/${u}`}`))
    )
  );

  if (normalizedUrls.length === 0) {
    return {
      ok: false,
      status: 400,
      submittedUrls: [],
      message: "Tidak ada URL valid untuk dikirim ke IndexNow.",
    };
  }

  const payload = {
    host: BRAND.canonicalHost,
    key,
    keyLocation: `${SITE_URL}/${key}.txt`,
    urlList: normalizedUrls,
  };

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const ok = response.status === 200 || response.status === 202;

  return {
    ok,
    status: response.status,
    submittedUrls: normalizedUrls,
    message: ok
      ? `Berhasil mengirim ${normalizedUrls.length} URL ke IndexNow.`
      : `IndexNow mengembalikan status ${response.status}.`,
  };
}
