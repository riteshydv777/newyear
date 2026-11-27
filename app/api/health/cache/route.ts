import { NextResponse } from 'next/server';
import { getCacheStats, cacheDel } from '@/lib/cache';
import { getAuthSession } from '@/lib/auth';

export async function GET() {
  const stats = getCacheStats();
  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    cache: stats,
  });
}

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required to purge cache' }, { status: 403 });
    }

    const { key } = await request.json().catch(() => ({ key: null }));

    if (key) {
      await cacheDel(key);
      return NextResponse.json({ success: true, message: `Cache key "${key}" purged successfully` });
    }

    // Purge common keys
    await Promise.allSettled([
      cacheDel('products:all'),
      cacheDel('settings:global'),
      cacheDel('stats:admin'),
    ]);

    return NextResponse.json({ success: true, message: 'All primary cache layers purged successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
