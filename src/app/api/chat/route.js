import Groq from "groq-sdk";
import MyInfo from "../../../assets/info/MyInfo";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 4096;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_OUTPUT_TOKENS = 800;
const REQUEST_TIMEOUT_MS = 20_000;

const RATE_LIMITS = [
  { windowMs: 60_000, maxRequests: 10 },
  { windowMs: 60 * 60_000, maxRequests: 60 },
];

const rateLimitStore =
  globalThis.__portfolioChatRateLimits ??
  (globalThis.__portfolioChatRateLimits = new Map());

function jsonResponse(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

function getClientIp(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const ip = forwardedFor.split(",")[0].trim();
    if (ip) return ip;
  }

  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("cf-connecting-ip")?.trim() ||
    "unknown"
  );
}

function checkRateLimit(ip) {
  const now = Date.now();
  const longestWindow = RATE_LIMITS[RATE_LIMITS.length - 1].windowMs;
  const timestamps = (rateLimitStore.get(ip) ?? []).filter(
    (timestamp) => now - timestamp < longestWindow,
  );

  for (const { windowMs, maxRequests } of RATE_LIMITS) {
    const hits = timestamps.filter(
      (timestamp) => now - timestamp < windowMs,
    );

    if (hits.length >= maxRequests) {
      rateLimitStore.set(ip, timestamps);
      const retryAfterMs = hits[0] + windowMs - now;
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)),
      };
    }
  }

  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);

  if (rateLimitStore.size > 2000) {
    for (const [key, entries] of rateLimitStore) {
      if (entries.every((timestamp) => now - timestamp >= longestWindow)) {
        rateLimitStore.delete(key);
      }
    }
  }

  return { allowed: true };
}

function getAllowedOrigins(request) {
  const origins = new Set();
  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0].trim() ||
    request.headers.get("host")?.trim();

  if (host) {
    const forwardedProto = request.headers
      .get("x-forwarded-proto")
      ?.split(",")[0]
      .trim();
    let protocol = forwardedProto;

    if (!protocol) {
      try {
        protocol = new URL(request.url).protocol.replace(":", "");
      } catch {
        protocol = "https";
      }
    }

    origins.add(`${protocol}://${host}`.toLowerCase());
  }

  try {
    origins.add(new URL(request.url).origin.toLowerCase());
  } catch {
    // Ignore malformed request URLs.
  }

  const configuredOrigins = process.env.CHAT_ALLOWED_ORIGINS;
  if (configuredOrigins) {
    for (const value of configuredOrigins.split(",")) {
      const trimmed = value.trim();
      if (!trimmed) continue;

      try {
        origins.add(new URL(trimmed).origin.toLowerCase());
      } catch {
        console.warn("Ignoring invalid origin in CHAT_ALLOWED_ORIGINS");
      }
    }
  }

  return origins;
}

function isOriginAllowed(request) {
  const allowedOrigins = getAllowedOrigins(request);
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  let candidateOrigin = origin;
  if (!candidateOrigin && referer) {
    try {
      candidateOrigin = new URL(referer).origin;
    } catch {
      return false;
    }
  }

  if (!candidateOrigin) return false;

  try {
    return allowedOrigins.has(new URL(candidateOrigin).origin.toLowerCase());
  } catch {
    return false;
  }
}

async function readBodyWithLimit(request, maxBytes) {
  const contentLength = request.headers.get("content-length");
  if (contentLength != null) {
    const parsedLength = Number(contentLength);
    if (!Number.isFinite(parsedLength) || parsedLength < 0) {
      return { invalid: true };
    }
    if (parsedLength > maxBytes) {
      return { tooLarge: true };
    }
  }

  if (!request.body) return { text: "" };

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let totalBytes = 0;
  let text = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => {});
        return { tooLarge: true };
      }

      text += decoder.decode(value, { stream: true });
    }

    text += decoder.decode();
    return { text };
  } catch {
    return { invalid: true };
  }
}

export async function POST(request) {
  if (!isOriginAllowed(request)) {
    return jsonResponse({ error: "Forbidden" }, 403);
  }

  const rateLimit = checkRateLimit(getClientIp(request));
  if (!rateLimit.allowed) {
    return jsonResponse(
      { error: "Too many messages. Please wait a moment and try again." },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) },
    );
  }

  const contentType = request.headers
    .get("content-type")
    ?.split(";")[0]
    .trim()
    .toLowerCase();

  if (contentType !== "application/json") {
    return jsonResponse({ error: "Content-Type must be application/json" }, 415);
  }

  const body = await readBodyWithLimit(request, MAX_BODY_BYTES);
  if (body.tooLarge) {
    return jsonResponse({ error: "Request body is too large" }, 413);
  }
  if (body.invalid) {
    return jsonResponse({ error: "Invalid request body" }, 400);
  }

  let payload;
  try {
    payload = JSON.parse(body.text);
  } catch {
    return jsonResponse({ error: "Invalid request body" }, 400);
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse({ error: "Invalid request body" }, 400);
  }

  const { message } = payload;
  if (typeof message !== "string" || !message.trim()) {
    return jsonResponse({ error: "Message is required" }, 400);
  }

  const trimmedMessage = message.trim();
  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    return jsonResponse(
      {
        error: `Message is too long (max ${MAX_MESSAGE_LENGTH} characters)`,
      },
      400,
    );
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error("Chat API error: GROQ_API_KEY is not configured");
    return jsonResponse({ error: "Chat service is not configured" }, 500);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const groq = new Groq({ apiKey });
    const result = await groq.chat.completions.create(
      {
        model: "openai/gpt-oss-120b",
        messages: [
          { role: "system", content: MyInfo },
          { role: "user", content: trimmedMessage },
        ],
        max_completion_tokens: MAX_OUTPUT_TOKENS,
      },
      {
        signal: controller.signal,
        timeout: REQUEST_TIMEOUT_MS,
      },
    );

    const text = result.choices?.[0]?.message?.content;
    if (!text) {
      throw new Error("Empty response from model");
    }

    return jsonResponse({ text });
  } catch (error) {
    if (controller.signal.aborted) {
      return jsonResponse(
        { error: "Chat request timed out. Please try again." },
        504,
      );
    }

    console.error("Chat request failed:", {
      status: error?.status,
      message: error?.message,
    });
    return jsonResponse(
      { error: "Chat service is temporarily unavailable. Please try again later." },
      502,
    );
  } finally {
    clearTimeout(timeout);
  }
}
