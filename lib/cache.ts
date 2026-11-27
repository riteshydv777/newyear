import { getRedisClient, isRedisAvailable, getRedisStatus } from './redis';

interface MemoryCacheEntry {
  value: any;
  expiresAt: number;
}

// In-Memory Fallback & Tier-2 Local Store
const memoryStore = new Map<string, MemoryCacheEntry>();

// Cache Performance Metrics
let cacheHits = 0;
let cacheMisses = 0;
let cacheWrites = 0;

// Periodic cleanup of expired items to prevent memory bloat
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of memoryStore.entries()) {
      if (entry.expiresAt <= now) {
        memoryStore.delete(key);
      }
    }
  }, 60000); // Sweep every 60s
}

/**
 * Get item from cache (Tier 1: Redis -> Tier 2: In-Memory)
 */
export async function cacheGet<T>(key: string): Promise<T | null> {
  const redis = getRedisClient();

  // Try Redis first if connected
  if (redis && isRedisAvailable()) {
    try {
      const data = await redis.get(key);
      if (data) {
        cacheHits++;
        return JSON.parse(data) as T;
      }
    } catch {
      // Redis failed, proceed to local memory
    }
  }

  // Check In-Memory fallback
  const entry = memoryStore.get(key);
  if (entry) {
    if (entry.expiresAt > Date.now()) {
      cacheHits++;
      return entry.value as T;
    }
    memoryStore.delete(key);
  }

  cacheMisses++;
  return null;
}

/**
 * Store item in cache with Time-To-Live in seconds
 */
export async function cacheSet<T>(key: string, value: T, ttlSeconds: number = 300): Promise<void> {
  cacheWrites++;
  const redis = getRedisClient();

  // Write to Redis
  if (redis && isRedisAvailable()) {
    try {
      await redis.setex(key, ttlSeconds, JSON.stringify(value));
    } catch {
      // Redis write failure is handled gracefully
    }
  }

  // Always write to local memory for ultra-fast Tier-2 reads
  memoryStore.set(key, {
    value,
    expiresAt: Date.now() + ttlSeconds * 1000,
  });
}

/**
 * Delete a specific key from cache
 */
export async function cacheDel(key: string): Promise<void> {
  const redis = getRedisClient();

  if (redis && isRedisAvailable()) {
    try {
      await redis.del(key);
    } catch {
      // Ignore
    }
  }

  memoryStore.delete(key);
}

/**
 * Cache-Aside Pattern: Check cache first, if missing run fetcher, store, and return.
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

  const fresh = await fetcher();

  if (fresh !== null && fresh !== undefined) {
    await cacheSet(key, fresh, ttlSeconds);
  }

  return fresh;
}

/**
 * Get current caching statistics & health
 */
export function getCacheStats() {
  const total = cacheHits + cacheMisses;
  const hitRatio = total > 0 ? ((cacheHits / total) * 100).toFixed(1) + '%' : '0%';

  return {
    hits: cacheHits,
    misses: cacheMisses,
    writes: cacheWrites,
    hitRatio,
    memoryKeysCount: memoryStore.size,
    redisStatus: getRedisStatus(),
  };
}
