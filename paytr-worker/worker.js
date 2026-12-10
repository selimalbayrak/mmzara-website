/**
 * MMZARA METAL - Hardened PayTR iFrame API Worker
 * Endpoints:
 *   GET  /health
 *   POST /api/paytr/token
 *   POST /api/paytr/callback
 */

const ALLOWED_ORIGINS = new Set([
  "https://mmzara.com",
  "https://www.mmzara.com",
  "http://localhost:8090",
  "http://127.0.0.1:8090",
  "http://localhost:8080",
  "http://127.0.0.1:8080",
]);

const CATALOG_CACHE_TTL_MS = 60_000;
let catalogCache = { data: null, url: "", fetchedAt: 0 };

function corsHeaders(origin) {
  const allowOrigin = origin && ALLOWED_ORIGINS.has(origin) ? origin : "https://mmzara.com";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function jsonResponse(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(origin),
    },
  });
}

function bytesToBase64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function utf8ToBase64(str) {
  return bytesToBase64(new TextEncoder().encode(str));
}

async function hmacSha256Base64(secretKey, message) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secretKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return bytesToBase64(new Uint8Array(sig));
}

async function timingSafeStringEqual(a, b) {
  const enc = new TextEncoder();
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(String(a || ""))),
    crypto.subtle.digest("SHA-256", enc.encode(String(b || ""))),
  ]);
  return crypto.subtle.timingSafeEqual(hashA, hashB);
}

function generateMerchantOid() {
  const rand = new Uint8Array(4);
  crypto.getRandomValues(rand);
  const hex = Array.from(rand, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `MMZ${Date.now()}${hex}`;
}

function sanitizeText(val, maxLen) {
  return String(val || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, maxLen);
}

async function loadAuthoritativeCatalog(env, siteOrigin) {
  const catalogUrl = (env.CATALOG_URL || `${siteOrigin}/data/products.json`).trim();
  const now = Date.now();
  if (
    catalogCache.data &&
    catalogCache.url === catalogUrl &&
    now - catalogCache.fetchedAt < CATALOG_CACHE_TTL_MS
  ) {
    return catalogCache.data;
  }

  const res = await fetch(catalogUrl, {
    headers: { Accept: "application/json" },
    cf: { cacheTtl: 60, cacheEverything: true },
  });
  if (!res.ok) {
    throw new Error(`Authoritative catalog fetch failed (${res.status})`);
  }

  const data = await res.json();
  if (!data || !Array.isArray(data.products)) {
    throw new Error("Invalid authoritative catalog schema");
  }

  catalogCache = { data, url: catalogUrl, fetchedAt: now };
  return data;
}

function computeHandleSku(product, mountType, colorCode, lockType) {
  const baseCode = mountType === "rozet" && product.rozetCode ? product.rozetCode : product.code;
  const lockSuffix = lockType === "wc" ? "3" : lockType === "yale" ? "2" : "1";
  if (/^(TR|TKR|TYR|MN|TKM)\d+1$/.test(baseCode)) {
    return `${baseCode.slice(0, -1) + lockSuffix}-${colorCode}`;
  }
  return `${baseCode}-${colorCode}-${lockType.toUpperCase()}`;
}

function resolveHandleSelection(item, product, colorsMap) {
  let mountType = item.mountType;
  if (mountType !== "ayna" && mountType !== "rozet") {
    const sku = String(item.sku || "");
    mountType = product.rozetCode && sku.startsWith(product.rozetCode.slice(0, -1)) ? "rozet" : "ayna";
  }

  let colorCode = typeof item.colorCode === "string" ? item.colorCode.trim() : "";
  if (!colorCode && typeof item.sku === "string") {
    const match = item.sku.match(/-(C\d{1,2})\b/);
    if (match) colorCode = match[1];
  }
  if (!colorsMap.has(colorCode)) {
    return { error: "Geçersiz veya eksik renk seçimi." };
  }

  let lockType = item.lockType;
  if (!["oda", "yale", "wc"].includes(lockType)) {
    const sku = String(item.sku || "");
    const variantStr = String(item.variant || "").toLowerCase();
    if (variantStr.includes("wc") || sku.includes("-WC") || /3-C\d+$/.test(sku)) lockType = "wc";
    else if (variantStr.includes("yale") || sku.includes("-YALE") || /2-C\d+$/.test(sku)) lockType = "yale";
    else lockType = "oda";
  }

  return { mountType, colorCode, lockType };
}

function verifyAndBuildOrder(rawItems, catalog) {
  if (!Array.isArray(rawItems) || rawItems.length === 0 || rawItems.length > 50) {
    return { error: "Sepet boş veya ürün sınırı aşıldı.", status: 400 };
  }

  const productMap = new Map(catalog.products.map((p) => [p.id, p]));
  const colorsMap = new Map((catalog.colors || []).map((c) => [c.code, c]));

  let subtotal = 0;
  const basketRows = [];

  for (const item of rawItems) {
    const productId = typeof item?.productId === "string" ? item.productId.trim() : "";
    const qty = Number(item?.qty);
    if (!productId || !Number.isInteger(qty) || qty < 1 || qty > 999) {
      return { error: "Geçersiz ürün kimliği veya adet.", status: 400 };
    }

    const product = productMap.get(productId);
    if (!product) {
      return { error: `Ürün katalogda bulunamadı (${productId}).`, status: 400 };
    }
    if (product.inStock === false) {
      return { error: `${product.name} şu anda stokta değil.`, status: 400 };
    }
    if (!product.showPrice) {
      return { error: `${product.name} online satışa açık değil (Teklif Al).`, status: 400 };
    }

    const vs = product.variantStock || {};
    let unitPrice = 0;
    let verifiedSku = product.code || product.id;

    if (product.has3Step) {
      const sel = resolveHandleSelection(item, product, colorsMap);
      if (sel.error) {
        return { error: sel.error, status: 400 };
      }

      if ((vs.disabledMounts || []).includes(sel.mountType)) {
        return { error: `${product.name} için seçilen tip stokta değil.`, status: 400 };
      }
      if ((vs.disabledColors || []).includes(sel.colorCode)) {
        return { error: `${product.name} için seçilen renk stokta değil.`, status: 400 };
      }
      if ((vs.disabledLocks || []).includes(sel.lockType)) {
        return { error: `${product.name} için seçilen kilit tipi stokta değil.`, status: 400 };
      }

      const base =
        sel.mountType === "rozet" && product.priceRozet
          ? Number(product.priceRozet)
          : Number(product.priceAyna);
      const wcAdd = sel.lockType === "wc" ? Number(product.wcExtra ?? 30) : 0;
      unitPrice = base + wcAdd;
      verifiedSku = computeHandleSku(product, sel.mountType, sel.colorCode, sel.lockType);
    } else {
      const opts = Array.isArray(product.options) ? product.options : [];
      const fins = Array.isArray(product.finishOptions) ? product.finishOptions : [];
      const opt = typeof item?.option === "string" ? item.option : "";
      const fin = typeof item?.finish === "string" ? item.finish : "";

      if (opts.length > 0) {
        if (!opts.includes(opt) || (vs.disabledOptions || []).includes(opt)) {
          return { error: `${product.name} için seçilen model/ölçü stokta değil.`, status: 400 };
        }
      }
      if (fins.length > 0) {
        if (!fins.includes(fin) || (vs.disabledFinishes || []).includes(fin)) {
          return { error: `${product.name} için seçilen kaplama stokta değil.`, status: 400 };
        }
      }

      unitPrice = Number(product.priceAyna || 0);
      if (opt) verifiedSku = `${verifiedSku}-${opt.replace(/\s+/g, "")}`;
    }

    if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
      return { error: `${product.name} için geçerli fiyat tanımlı değil.`, status: 400 };
    }

    subtotal += unitPrice * qty;
    basketRows.push([sanitizeText(`${product.name} (${verifiedSku})`, 120), unitPrice.toFixed(2), qty]);
  }

  const freeThreshold = Number(catalog.freeShippingThreshold ?? 2500);
  const baseShipping = Number(catalog.shippingFee ?? 120);
  const shipping = subtotal >= freeThreshold ? 0 : baseShipping;
  const total = subtotal + shipping;

  if (shipping > 0) {
    basketRows.push(["Kargo Ücreti", shipping.toFixed(2), 1]);
  }

  return { subtotal, shipping, total, basketRows };
}

async function handleGetToken(request, env, origin) {
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse({ status: "error", reason: "Yetkisiz kaynak (Origin)." }, 403, origin);
  }

  const merchantId = (env.PAYTR_MERCHANT_ID || "").trim();
  const merchantKey = (env.PAYTR_MERCHANT_KEY || "").trim();
  const merchantSalt = (env.PAYTR_MERCHANT_SALT || "").trim();

  if (!merchantId || !merchantKey || !merchantSalt) {
    return jsonResponse(
      {
        status: "error",
        reason: "PayTR mağaza kimlik bilgileri Cloudflare Secrets üzerinde henüz tanımlanmadı.",
      },
      503,
      origin
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ status: "error", reason: "Geçersiz JSON isteği." }, 400, origin);
  }

  const email = sanitizeText(body?.customer?.email, 100);
  const userName = sanitizeText(body?.customer?.fullname, 60);
  const userPhone = sanitizeText(body?.customer?.phone, 20);
  const city = sanitizeText(body?.customer?.city, 40);
  const district = sanitizeText(body?.customer?.district, 40);
  const street = sanitizeText(body?.customer?.address, 280);
  const userAddress = sanitizeText(`${street} ${district} ${city}`, 380);

  if (!email || !userName || !userPhone || !userAddress) {
    return jsonResponse({ status: "error", reason: "Müşteri iletişim ve adres bilgileri eksik." }, 400, origin);
  }

  const siteOrigin = (env.SITE_ORIGIN || "https://mmzara.com").replace(/\/+$/, "");

  let catalog;
  try {
    catalog = await loadAuthoritativeCatalog(env, siteOrigin);
  } catch (err) {
    console.log(JSON.stringify({ event: "catalog_fetch_error", message: String(err?.message || err) }));
    return jsonResponse({ status: "error", reason: "Ürün fiyat kataloğu doğrulanamadı." }, 503, origin);
  }

  const verified = verifyAndBuildOrder(body?.items, catalog);
  if (verified.error) {
    return jsonResponse({ status: "error", reason: verified.error }, verified.status || 400, origin);
  }

  const { subtotal, shipping, total, basketRows } = verified;
  const userBasket = utf8ToBase64(JSON.stringify(basketRows));
  const paymentAmount = String(Math.round(total * 100));
  const merchantOid = generateMerchantOid();
  const userIp = request.headers.get("CF-Connecting-IP") || "127.0.0.1";
  const noInstallment = "0";
  const maxInstallment = "0";
  const currency = "TL";
  const testMode = env.PAYTR_TEST_MODE === "0" ? "0" : "1";

  const hashStr =
    merchantId +
    userIp +
    merchantOid +
    email +
    paymentAmount +
    userBasket +
    noInstallment +
    maxInstallment +
    currency +
    testMode;

  const paytrToken = await hmacSha256Base64(merchantKey, hashStr + merchantSalt);

  const formParams = new URLSearchParams({
    merchant_id: merchantId,
    user_ip: userIp,
    merchant_oid: merchantOid,
    email,
    payment_amount: paymentAmount,
    paytr_token: paytrToken,
    user_basket: userBasket,
    debug_on: testMode === "1" ? "1" : "0",
    no_installment: noInstallment,
    max_installment: maxInstallment,
    user_name: userName,
    user_address: userAddress,
    user_phone: userPhone,
    merchant_ok_url: `${siteOrigin}/odeme-basarili.html?oid=${encodeURIComponent(merchantOid)}`,
    merchant_fail_url: `${siteOrigin}/odeme-hata.html?oid=${encodeURIComponent(merchantOid)}`,
    timeout_limit: "30",
    currency,
    test_mode: testMode,
    lang: ["tr", "en"].includes(body?.lang) ? body.lang : "tr",
  });

  const paytrRes = await fetch("https://www.paytr.com/odeme/api/get-token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: formParams.toString(),
  });

  const paytrJson = await paytrRes.json();
  console.log(
    JSON.stringify({
      event: "paytr_get_token",
      merchant_oid: merchantOid,
      status: paytrJson.status,
      test_mode: testMode,
      verified_total_kurus: paymentAmount,
      reason: paytrJson.reason || null,
    })
  );

  if (paytrJson.status !== "success" || !paytrJson.token) {
    return jsonResponse(
      {
        status: "failed",
        reason: paytrJson.reason || "PayTR token alınamadı.",
      },
      400,
      origin
    );
  }

  return jsonResponse(
    {
      status: "success",
      token: paytrJson.token,
      merchant_oid: merchantOid,
      iframeUrl: `https://www.paytr.com/odeme/guvenli/${paytrJson.token}`,
      verifiedSubtotal: subtotal,
      verifiedShipping: shipping,
      verifiedTotal: total,
    },
    200,
    origin
  );
}

async function handleCallback(request, env) {
  const merchantKey = (env.PAYTR_MERCHANT_KEY || "").trim();
  const merchantSalt = (env.PAYTR_MERCHANT_SALT || "").trim();

  if (!merchantKey || !merchantSalt) {
    return new Response("PAYTR secrets not configured", { status: 500 });
  }

  const rawBody = await request.text();
  const params = new URLSearchParams(rawBody);
  const merchantOid = params.get("merchant_oid") || "";
  const status = params.get("status") || "";
  const totalAmount = params.get("total_amount") || "";
  const receivedHash = params.get("hash") || "";
  const testMode = params.get("test_mode") || "";
  const failedReasonMsg = params.get("failed_reason_msg") || "";

  if (!merchantOid || !status || !totalAmount || !receivedHash) {
    console.log(JSON.stringify({ event: "paytr_callback_missing_fields", merchant_oid: merchantOid }));
    return new Response("PAYTR notification failed: missing parameters", { status: 403 });
  }

  const expectedHash = await hmacSha256Base64(
    merchantKey,
    merchantOid + merchantSalt + status + totalAmount
  );

  const isValid = await timingSafeStringEqual(receivedHash, expectedHash);
  if (!isValid) {
    console.log(JSON.stringify({ event: "paytr_callback_invalid_hash", merchant_oid: merchantOid }));
    return new Response("PAYTR notification failed: bad hash", { status: 403 });
  }

  console.log(
    JSON.stringify({
      event: "paytr_callback_ok",
      merchant_oid: merchantOid,
      status,
      total_amount: totalAmount,
      test_mode: testMode,
      failed_reason_msg: failedReasonMsg || null,
    })
  );

  return new Response("OK", {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

async function handleAdminLogin(request, env, origin) {
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse({ ok: false, reason: "Yetkisiz kaynak (Origin)." }, 403, origin);
  }

  const adminPassword = (env.ADMIN_PASSWORD || "").trim();
  if (!adminPassword) {
    return jsonResponse({ ok: false, configured: false }, 200, origin);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, configured: true }, 400, origin);
  }

  const password = typeof body?.password === "string" ? body.password : "";
  if (!password) {
    return jsonResponse({ ok: false, configured: true }, 401, origin);
  }

  const isValid = await timingSafeStringEqual(password, adminPassword);
  console.log(JSON.stringify({ event: "admin_login_attempt", success: isValid }));
  return jsonResponse({ ok: isValid, configured: true }, isValid ? 200 : 401, origin);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      return jsonResponse(
        {
          ok: true,
          service: "mmzara-paytr",
          testMode: env.PAYTR_TEST_MODE === "0" ? "0" : "1",
          secretsConfigured: Boolean(env.PAYTR_MERCHANT_ID && env.PAYTR_MERCHANT_KEY && env.PAYTR_MERCHANT_SALT),
          serverPriceVerification: true,
          adminAuthConfigured: Boolean((env.ADMIN_PASSWORD || "").trim()),
        },
        200,
        origin
      );
    }

    if (request.method === "POST" && url.pathname === "/api/admin/login") {
      return handleAdminLogin(request, env, origin);
    }

    if (request.method === "POST" && url.pathname === "/api/paytr/token") {
      return handleGetToken(request, env, origin);
    }

    if (request.method === "POST" && url.pathname === "/api/paytr/callback") {
      return handleCallback(request, env);
    }

    return jsonResponse({ status: "error", reason: "Not found" }, 404, origin);
  },
};
