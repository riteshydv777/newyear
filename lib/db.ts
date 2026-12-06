import mysql, { Pool, PoolConnection } from 'mysql2/promise';

declare global {
  // eslint-disable-next-line no-var
  var _mysqlPool: Pool | undefined;
}

const useSsl =
  process.env.MYSQL_SSL === 'true' ||
  process.env.MYSQL_SSL === '1' ||
  Boolean(process.env.MYSQL_HOST && !['localhost', '127.0.0.1'].includes(process.env.MYSQL_HOST));

const poolConfig: mysql.PoolOptions = {
  host: process.env.MYSQL_HOST || 'localhost',
  port: Number(process.env.MYSQL_PORT) || 3306,
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || 'root',
  database: process.env.MYSQL_DATABASE || 'make_your_wish_db',
  waitForConnections: true,
  connectionLimit: Number(process.env.MYSQL_POOL_LIMIT) || 50,
  maxIdle: 15,
  idleTimeout: 60000,
  queueLimit: 200,
  connectTimeout: 8000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  ...(useSsl ? { ssl: { rejectUnauthorized: false } } : {}),
};

export const pool: Pool = global._mysqlPool || mysql.createPool(poolConfig);

if (process.env.NODE_ENV !== 'production') {
  global._mysqlPool = pool;
}

/**
 * mysql2 throws if any bind parameter is `undefined`.
 * Convert all `undefined` values to SQL `null` to guarantee zero parameter crashes.
 */
function sanitizeParams(params: any[]): any[] {
  return params.map((p) => (p === undefined ? null : p));
}

export async function query<T = any>(sql: string, params: any[] = []): Promise<T> {
  const [results] = await pool.execute(sql, sanitizeParams(params));
  return results as T;
}

/**
 * Execute multiple SQL statements inside an atomic MySQL transaction.
 * Automatically commits on success and rolls back on any error.
 */
export async function withTransaction<T>(
  fn: (exec: <R = any>(sql: string, params?: any[]) => Promise<R>, conn: PoolConnection) => Promise<T>
): Promise<T> {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const exec = async <R = any>(sql: string, params: any[] = []): Promise<R> => {
      const [results] = await conn.execute(sql, sanitizeParams(params));
      return results as R;
    };
    const result = await fn(exec, conn);
    await conn.commit();
    return result;
  } catch (error) {
    await conn.rollback().catch(() => {});
    throw error;
  } finally {
    conn.release();
  }
}

export async function checkDbHealth(): Promise<{ connected: boolean; latencyMs: number; error?: string }> {
  const start = Date.now();
  try {
    await pool.query('SELECT 1');
    return { connected: true, latencyMs: Date.now() - start };
  } catch (err: any) {
    return { connected: false, latencyMs: Date.now() - start, error: err?.message || 'DB unreachable' };
  }
}

export default pool;
