/**
 * Placeholder rate limiter, in-memory only. This is fine for a single
 * server instance but resets on every deploy/restart and doesn't share
 * state across multiple instances — before real production traffic,
 * swap the Map below for Upstash Redis (`@upstash/ratelimit`) or
 * equivalent, keeping the same `checkRateLimit()` signature so call
 * sites (Server Actions, route handlers) don't need to change.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetInSeconds: number;
}

/**
 * @param key Unique identifier for the caller — typically `${action}:${ip}`.
 * @param limit Max requests allowed within the window.
 * @param windowSeconds Length of the sliding window, in seconds.
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): RateLimitResult {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return { allowed: true, remaining: limit - 1, resetInSeconds: windowSeconds };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds: Math.ceil((existing.resetAt - now) / 1000),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: limit - existing.count,
    resetInSeconds: Math.ceil((existing.resetAt - now) / 1000),
  };
}
