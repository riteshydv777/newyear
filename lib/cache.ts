import { getRedisClient, isRedisAvailable, getRedisStatus } from './redis';

interface MemoryCacheEntry {
  value: any;
  expiresAt: number;
}

// Persist memory cache and metrics across Next.js hot reloads / module instances
declare global {
  // eslint-disable-next-line no-var
  var _memoryCacheStore: Map<string, MemoryCacheEntry> | undefined;
  // eslint-disable-next-line no-var
  var _inFlightRequests: Map<string, Promise<any>> | undefined;
  // eslint-disable-next-line no-var
  var _cacheMetrics: { hits: number; misses: number; writes: number } | undefined;
}

const memoryStore = global._memoryCacheStore || new Map<string, MemoryCacheEntry>();
const inFlightRequests = global._inFlightRequests || new Map<string, Promise<any>>();
const metrics = global._cacheMetrics || { hits: 0, misses: 0, writes: 0 };

if (process.env.NODE_ENV !== 'production') {
  global._memoryCacheStore = memoryStore;
  global._inFlightRequests = inFlightRequests;
  global._cacheMetrics = metrics;
}

const MAX_MEMORY_KEYS = 500;

// Periodic cleanup of expired items to prevent memory bloat
if (typeof setInterval !== 'undefined') {
  const timer = setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of memoryStore.entries()) {
      if (entry.expiresAt <= now) {
        memoryStore.delete(key);
      }
    }
  }, 60000);
  if (typeof (timer as any).unref === 'function') {
    (timer as any).unref();
  }
}

/**
 * Get item from cache (Tier 1: In-Memory L1 -> Tier 2: Redis L2)
 */
export async function cacheGet<T>(key: string): Promise<T | null> {
  // 1. Check ultra-fast L1 In-Memory cache first (<0.1ms)
  const entry = memoryStore.get(key);
  if (entry) {
    if (entry.expiresAt > Date.now()) {
      metrics.hits++;
      return entry.value as T;
    }
    memoryStore.delete(key);
  }

  // 2. Check L2 Redis if connected
  const redis = getRedisClient();
  if (redis && isRedisAvailable()) {
    try {
      const data = await redis.get(key);
      if (data) {
        const parsed = JSON.parse(data) as T;
        metrics.hits++;
        // Warm L1 cache briefly (15s) to cut Redis network hops during burst traffic
        setMemoryEntry(key, parsed, 15);
        return parsed;
      }
    } catch {
      // Redis failed gracefully
    }
  }

  metrics.misses++;
  return null;
}

function setMemoryEntry<T>(key: string, value: T, ttlSeconds: number) {
  if (memoryStore.size >= MAX_MEMORY_KEYS) {
    const oldestKey = memoryStore.keys().next().value;
    if (oldestKey) memoryStore.delete(oldestKey);
  }
  memoryStore.set(key, {
    value,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

/**
 * Store item in cache with Time-To-Live in seconds
 */
export async function cacheSet<T>(key: string, value: T, ttlSeconds: number = 300): Promise<void> {
  metrics.writes++;
  setMemoryEntry(key, value, ttlSeconds);

  const redis = getRedisClient();
  if (redis && isRedisAvailable()) {
    try {
      await redis.setex(key, ttlSeconds, JSON.stringify(value));
    } catch {
      // Redis write failure is handled gracefully
    }
  }
}

/**
 * Delete a specific key from cache
 */
export async function cacheDel(key: string): Promise<void> {
  memoryStore.delete(key);
  inFlightRequests.delete(key);

  const redis = getRedisClient();
  if (redis && isRedisAvailable()) {
    try {
      await redis.del(key);
    } catch {
      // Ignore
    }
  }
}

/**
 * Cache-Aside Pattern with Singleflight Stampede Protection:
 * If 1,000 requests arrive on a cold key simultaneously, only 1 DB query executes
 * and all 1,000 callers share the exact same promise.
 */
export async function cacheRemember<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const cached = await cacheGet<T>(key);
  if (cached !== null && cached !== undefined) {
    return cached;
  }

  // Deduplicate concurrent cold fetches for the same key (Cache Stampede Prevention)
  const existingPromise = inFlightRequests.get(key);
  if (existingPromise) {
    return existingPromise as Promise<T>;
  }

  const fetchPromise = (async () => {
    try {
      const fresh = await fetcher();
      if (fresh !== null && fresh !== undefined) {
        await cacheSet(key, fresh, ttlSeconds);
      }
      return fresh;
    } finally {
      inFlightRequests.delete(key);
    }
  })();

  inFlightRequests.set(key, fetchPromise);
  return fetchPromise;
}

/**
 * Get current caching statistics & health
 */
export function getCacheStats() {
  const total = metrics.hits + metrics.misses;
  const hitRatio = total > 0 ? ((metrics.hits / total) * 100).toFixed(1) + '%' : '100%';

  return {
    hits: metrics.hits,
    misses: metrics.misses,
    writes: metrics.writes,
    hitRatio,
    memoryKeysCount: memoryStore.size,
    redisStatus: getRedisStatus(),
  };
}
