type JsonBodyResult<T> =
  | { ok: true; value: T }
  | { ok: false; status: 400 | 413 | 415; error: string };

type RateWindow = { count: number; resetAt: number };

const rateWindows = new Map<string, RateWindow>();
let lastRateWindowCleanup = 0;
const MAX_RATE_WINDOWS = 4_096;

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return false;

  try {
    const url = new URL(origin);
    return (
      url.host.toLowerCase() === host.toLowerCase() &&
      (process.env.NODE_ENV !== "production" || url.protocol === "https:")
    );
  } catch {
    return false;
  }
}

export async function readJsonBody<T>(
  request: Request,
  maxBytes: number,
): Promise<JsonBodyResult<T>> {
  const contentType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    return { ok: false, status: 415, error: "Send a JSON request." };
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > maxBytes) {
    return { ok: false, status: 413, error: "Request body is too large." };
  }

  if (!request.body) {
    return { ok: false, status: 400, error: "Request body is required." };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel();
        return { ok: false, status: 413, error: "Request body is too large." };
      }
      chunks.push(value);
    }
  } catch {
    return { ok: false, status: 400, error: "Could not read request body." };
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return {
      ok: true,
      value: JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)) as T,
    };
  } catch {
    return { ok: false, status: 400, error: "Request body must contain valid JSON." };
  }
}

export function checkRateLimit(
  request: Request,
  action: string,
  limit: number,
  windowMs: number,
) {
  const ip =
    request.headers.get("x-real-ip")?.trim() ||
    (request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown");
  const key = `${action}:${ip.slice(0, 100)}`;
  const now = Date.now();

  if (now - lastRateWindowCleanup > 60_000) {
    for (const [windowKey, window] of rateWindows) {
      if (window.resetAt <= now) rateWindows.delete(windowKey);
    }
    lastRateWindowCleanup = now;
  }

  let current = rateWindows.get(key);
  if (!current && rateWindows.size >= MAX_RATE_WINDOWS) {
    return { allowed: false, retryAfter: 60 };
  }
  if (!current || current.resetAt <= now) {
    current = { count: 0, resetAt: now + windowMs };
    rateWindows.set(key, current);
  }

  current.count += 1;
  return {
    allowed: current.count <= limit,
    retryAfter: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
  };
}