import Redis, { RedisOptions } from 'ioredis';

declare global {
  // eslint-disable-next-line no-var
  var _redisClient: Redis | null | undefined;
  // eslint-disable-next-line no-var
  var _redisStatus: 'connected' | 'disconnected' | 'offline';
}

let isConnecting = false;

export function getRedisClient(): Redis | null {
  if (global._redisClient) {
    return global._redisClient;
  }

  const redisUrl = process.env.REDIS_URL;
  const redisHost = process.env.REDIS_HOST;

  // If no Redis config provided, return null (triggers silent in-memory fallback)
  if (!redisUrl && !redisHost) {
    global._redisStatus = 'offline';
    return null;
  }

  if (isConnecting) return null;
  isConnecting = true;

  try {
    const options: RedisOptions = {
      maxRetriesPerRequest: 1,
      connectTimeout: 2000,
      enableOfflineQueue: false,
      lazyConnect: true,
      retryStrategy(times) {
        if (times > 3) return null; // stop retrying after 3 attempts
        return Math.min(times * 500, 2000);
      },
    };

    const client = redisUrl
      ? new Redis(redisUrl, options)
      : new Redis({
          host: redisHost || '127.0.0.1',
          port: Number(process.env.REDIS_PORT) || 6379,
          password: process.env.REDIS_PASSWORD || undefined,
          ...options,
        });

    client.on('connect', () => {
      global._redisStatus = 'connected';
      console.log('⚡ [Redis] Connected successfully');
    });

    client.on('ready', () => {
      global._redisStatus = 'connected';
    });

    client.on('error', (err: any) => {
      global._redisStatus = 'disconnected';
      if (err?.code !== 'ECONNREFUSED') {
        console.warn('⚠️ [Redis]', err.message);
      }
    });

    client.on('close', () => {
      global._redisStatus = 'disconnected';
    });

    // Attempt initial connect without blocking thread
    client.connect().catch(() => {
      global._redisStatus = 'disconnected';
    });

    global._redisClient = client;
    isConnecting = false;
    return client;
  } catch (error) {
    global._redisStatus = 'offline';
    isConnecting = false;
    return null;
  }
}

export function isRedisAvailable(): boolean {
  return global._redisStatus === 'connected';
}

export function getRedisStatus(): string {
  return global._redisStatus || 'offline';
}
