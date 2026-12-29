// ADB Doctor — Verificador de enlaces 404 (VirusTotal + Hybrid-Analysis)
// Gratis en Cloudflare Workers (100.000 req/día sin tarjeta).
// - Hybrid-Analysis: funciona SIN API key leyendo la respuesta SSR de /sample/<sha256>
//   (opcional: añade el secreto HA_API_KEY si prefieres usar la API v2).
// - VirusTotal: añade el secreto gratuito VT_API_KEY en Settings -> Variables and Secrets.

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function jsonResp(data, status = 200, cacheSeconds = 0) {
  const headers = {
    ...CORS_HEADERS,
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": cacheSeconds > 0 ? `public, max-age=${cacheSeconds}` : "no-store",
  };
  return new Response(JSON.stringify(data), { status, headers });
}

async function checkHybridAnalysis(sha256, env) {
  if (env.HA_API_KEY) {
    try {
      const r = await fetch(`https://hybrid-analysis.com/api/v2/overview/${sha256}`, {
        headers: {
          "api-key": env.HA_API_KEY,
          "User-Agent": "Falcon Sandbox",
          "Accept": "application/json",
        },
        cf: { cacheTtl: 0 },
      });
      if (r.status === 200) return "found";
      if (r.status === 404) return "not_found";
      if (r.status === 429) return "rate_limited";
      if (r.status === 401 || r.status === 403) return "auth_error";
      return "unknown";
    } catch {
      return "unknown";
    }
  }

  try {
    const r = await fetch(`https://hybrid-analysis.com/sample/${sha256}`, {
      headers: {
        "User-Agent": BROWSER_UA,
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
      cf: { cacheTtl: 0 },
    });
    if (r.status === 404) return "not_found";
    if (r.status === 429) return "rate_limited";
    if (r.status !== 200) return "unknown";

    const html = await r.text();
    if (
      /NEXT_HTTP_ERROR_FALLBACK;404|Page Not Found/i.test(html) ||
      (html.includes('content="noindex"') && !html.includes("threat_score"))
    ) {
      return "not_found";
    }
    if (html.includes("threat_score") || html.includes('"verdict"')) {
      return "found";
    }
    return "unknown";
  } catch {
    return "unknown";
  }
}

async function checkVirusTotal(sha256, env) {
  if (!env.VT_API_KEY) return "no_key";
  try {
    const r = await fetch(`https://www.virustotal.com/api/v3/files/${sha256}`, {
      headers: {
        "x-apikey": env.VT_API_KEY,
        "Accept": "application/json",
      },
      cf: { cacheTtl: 0 },
    });
    if (r.status === 200) return "found";
    if (r.status === 404) return "not_found";
    if (r.status === 429) return "rate_limited";
    if (r.status === 401 || r.status === 403) return "auth_error";
    return "unknown";
  } catch {
    return "unknown";
  }
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "GET") {
      return jsonResp({ ok: false, error: "method_not_allowed" }, 405);
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/" || path === "/health") {
      return jsonResp({
        ok: true,
        service: "adb-doctor-link-checker",
        vtConfigured: Boolean(env.VT_API_KEY),
        haConfigured: true,
        haMode: env.HA_API_KEY ? "api_v2" : "ssr",
      });
    }

    if (path !== "/check") {
      return jsonResp({ ok: false, error: "not_found" }, 404);
    }

    const sha256 = (url.searchParams.get("sha256") || "").trim().toLowerCase();
    const service = (url.searchParams.get("service") || "all").trim().toLowerCase();

    if (!/^[a-f0-9]{64}$/.test(sha256)) {
      return jsonResp({ ok: false, error: "invalid_sha256" }, 400);
    }
    if (!["all", "vt", "ha"].includes(service)) {
      return jsonResp({ ok: false, error: "invalid_service" }, 400);
    }

    const cache = typeof caches !== "undefined" ? caches.default : null;
    const cacheKeyUrl = new URL(url.origin);
    cacheKeyUrl.pathname = "/__cache/v1";
    cacheKeyUrl.searchParams.set("sha256", sha256);
    cacheKeyUrl.searchParams.set("service", service);
    cacheKeyUrl.searchParams.set("vtk", env.VT_API_KEY ? "1" : "0");
    const cacheKey = new Request(cacheKeyUrl.toString(), { method: "GET" });

    if (cache) {
      const hit = await cache.match(cacheKey);
      if (hit) return hit;
    }

    const [vt, ha] = await Promise.all([
      service === "all" || service === "vt" ? checkVirusTotal(sha256, env) : Promise.resolve("skipped"),
      service === "all" || service === "ha" ? checkHybridAnalysis(sha256, env) : Promise.resolve("skipped"),
    ]);

    const body = {
      ok: true,
      sha256,
      vt,
      ha,
      vtConfigured: Boolean(env.VT_API_KEY),
    };

    const checkedStatuses = [];
    if (service === "all" || service === "vt") checkedStatuses.push(vt);
    if (service === "all" || service === "ha") checkedStatuses.push(ha);

    const allDefinite = checkedStatuses.every((s) => s === "found" || s === "not_found" || s === "no_key");
    const ttl = !allDefinite ? 0 : checkedStatuses.includes("not_found") ? 21600 : 86400;

    const resp = jsonResp(body, 200, ttl);
    if (cache && ttl > 0 && ctx && typeof ctx.waitUntil === "function") {
      ctx.waitUntil(cache.put(cacheKey, resp.clone()));
    }
    return resp;
  },
};
