import { NextResponse } from 'next/server';
import { checkDbHealth } from '@/lib/db';
import { getCacheStats } from '@/lib/cache';
import { getRazorpayConfig } from '@/lib/razorpay';

export async function GET() {
  const db = await checkDbHealth();
  const cache = getCacheStats();
  const razorpay = getRazorpayConfig();

  const healthy = db.connected;

  return NextResponse.json(
    {
      status: healthy ? 'healthy' : 'degraded',
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      database: db,
      cache,
      payments: {
        razorpayConfigured: razorpay.isConfigured,
        codEnabled: true,
      },
    },
    { status: healthy ? 200 : 503 }
  );
}
