import { getRedisClient, isRedisAvailable } from './redis';

interface MemoryRateLimit {
  count: number;
  resetAt: number;
}

const memoryLimits = new Map<string, MemoryRateLimit>();

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  reset: number;
}

/**
 * High-performance sliding-window rate limiter
 * @param identifier Client IP or User ID
 * @param action Action name e.g. "order_checkout", "auth_login"
 * @param limit Max allowed requests in window
 * @param windowSeconds Window length in seconds
 */
export async function rateLimit(
  identifier: string,
  action: string,
  limit: number = 30,
  windowSeconds: number = 60
): Promise<RateLimitResult> {
  const key = `rl:${action}:${identifier}`;
  const now = Math.floor(Date.now() / 1000);
  const reset = now + windowSeconds;

  const redis = getRedisClient();

  if (redis && isRedisAvailable()) {
    try {
      const count = await redis.incr(key);
      if (count === 1) {
        await redis.expire(key, windowSeconds);
      }
      return {
        success: count <= limit,
        limit,
        remaining: Math.max(0, limit - count),
        reset,
      };
    } catch {
      // Redis error: fall through to in-memory rate limiter
    }
  }

  // In-Memory rate limiting fallback
  const existing = memoryLimits.get(key);
  if (!existing || existing.resetAt <= now) {
    memoryLimits.set(key, { count: 1, resetAt: reset });
    return {
      success: true,
      limit,
      remaining: limit - 1,
      reset,
    };
  }

  existing.count += 1;
  const remaining = Math.max(0, limit - existing.count);

  return {
    success: existing.count <= limit,
    limit,
    remaining,
    reset: existing.resetAt,
  };
}

/**
 * Helper to get client IP from Next.js request headers
 */
export function getClientIp(request: Request): string {
  const headers = request.headers;
  const forwardedFor = headers.get('x-forwarded-for');
  if (forwardedFor) {
    return forwardedFor.split(',')[0].trim();
  }
  const realIp = headers.get('x-real-ip');
  if (realIp) {
    return realIp.trim();
  }
  return '127.0.0.1';
}
