/**
 * MMZARA METAL - PayTR iFrame API Worker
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

async function handleGetToken(request, env, origin) {
  const merchantId = (env.PAYTR_MERCHANT_ID || "786634").trim();
  const merchantKey = (env.PAYTR_MERCHANT_KEY || "").trim();
  const merchantSalt = (env.PAYTR_MERCHANT_SALT || "").trim();

  if (!merchantKey || !merchantSalt) {
    return jsonResponse(
      {
        status: "error",
        reason: "PAYTR_MERCHANT_KEY / PAYTR_MERCHANT_SALT Cloudflare Secrets üzerinden henüz tanımlanmadı.",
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

  const items = Array.isArray(body?.items) ? body.items : [];
  if (items.length === 0) {
    return jsonResponse({ status: "error", reason: "Sepet boş." }, 400, origin);
  }

  const totalTry = Number(body?.total);
  if (!Number.isFinite(totalTry) || totalTry <= 0) {
    return jsonResponse({ status: "error", reason: "Geçersiz sipariş tutarı." }, 400, origin);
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

  const basketRows = items.map((item) => {
    const label = sanitizeText(`${item.name || "Ürün"} (${item.sku || ""})`, 120);
    const unitPrice = Number(item.unitPrice || 0).toFixed(2);
    const qty = Math.max(1, Math.min(999, Math.floor(Number(item.qty || 1))));
    return [label, unitPrice, qty];
  });

  if (Number(body?.shipping || 0) > 0) {
    basketRows.push(["Kargo Ücreti", Number(body.shipping).toFixed(2), 1]);
  }

  const userBasket = utf8ToBase64(JSON.stringify(basketRows));
  const paymentAmount = String(Math.round(totalTry * 100));
  const merchantOid = generateMerchantOid();
  const userIp = request.headers.get("CF-Connecting-IP") || "127.0.0.1";
  const noInstallment = "0";
  const maxInstallment = "0";
  const currency = "TL";
  const testMode = env.PAYTR_TEST_MODE === "0" ? "0" : "1";
  const siteOrigin = (env.SITE_ORIGIN || "https://mmzara.com").replace(/\/+$/, "");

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

  const expectedHash = await hmacSha256Base64(
    merchantKey,
    merchantOid + merchantSalt + status + totalAmount
  );

  const isValid = await timingSafeStringEqual(receivedHash, expectedHash);
  if (!isValid) {
    console.log(JSON.stringify({ event: "paytr_callback_invalid_hash", merchant_oid: merchantOid }));
    return new Response("PAYTR notification failed: bad hash", { status: 400 });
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
          merchantId: env.PAYTR_MERCHANT_ID || "786634",
          testMode: env.PAYTR_TEST_MODE === "0" ? "0" : "1",
          secretsConfigured: Boolean(env.PAYTR_MERCHANT_KEY && env.PAYTR_MERCHANT_SALT),
        },
        200,
        origin
      );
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
