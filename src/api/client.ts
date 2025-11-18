const RAW_API_BASE = import.meta.env.VITE_API_BASE_URL;
function resolveApiBase() {
  // нет переменной -> по умолчанию текущий origin + /api/v1
  if (!RAW_API_BASE) return `${window.location.origin}/api/v1/`;
  // относительный путь (/api/v1) -> привязываем к текущему origin
  if (RAW_API_BASE.startsWith('/')) {
    return new URL(RAW_API_BASE, window.location.origin).toString();
  }
  // абсолютный URL -> как передали
  return RAW_API_BASE;
}
export const API_BASE_URL = resolveApiBase().replace(/\/+$/, '') + '/';
export type Language = "RU" | "EN" | "UZ";

const mapLang = (l?: Language) => {
  if (!l) return "ru";
  const m = { RU: "ru", EN: "en", UZ: "uz" } as const;
  return m[l] || "ru";
};

type Query = Record<string, string | number | boolean | undefined | null>;

function buildUrl(path: string, params?: Query) {
  const url = new URL(path.replace(/^\//, ""), API_BASE_URL.endsWith("/") ? API_BASE_URL : API_BASE_URL + "/");
  if (params) {
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    });
  }
  return url.toString();
}

export async function apiGet<T>(path: string, opts?: { lang?: Language; query?: Query; signal?: AbortSignal }): Promise<T> {
  const url = buildUrl(path, { ...(opts?.query || {}), lang: mapLang(opts?.lang) });
  const res = await fetch(url, { signal: opts?.signal, credentials: "include" });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`GET ${url} failed: ${res.status} ${res.statusText} ${text}`);
  }
  return (await res.json()) as T;
}

export async function apiPost<T>(path: string, body: unknown, opts?: { lang?: Language; query?: Query; signal?: AbortSignal }): Promise<T> {
  const url = buildUrl(path, { ...(opts?.query || {}), lang: mapLang(opts?.lang) });
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: opts?.signal,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`POST ${url} failed: ${res.status} ${res.statusText} ${text}`);
  }
  return (await res.json()) as T;
}
