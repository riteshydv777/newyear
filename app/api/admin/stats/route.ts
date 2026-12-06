import { NextResponse } from 'next/server';
import { query, checkDbHealth } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { cacheRemember, getCacheStats } from '@/lib/cache';
import { getRazorpayConfig } from '@/lib/razorpay';

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const stats = await cacheRemember('stats:admin', 20, async () => {
      const [revenueRow] = await query<any[]>(
        'SELECT COALESCE(SUM(total_amount), 0) as totalRevenue FROM orders WHERE order_status != "cancelled"'
      );
      const [paidRow] = await query<any[]>(
        'SELECT COALESCE(SUM(total_amount), 0) as paidRevenue, COUNT(*) as paidCount FROM orders WHERE payment_status = "paid" AND order_status != "cancelled"'
      );
      const [codRow] = await query<any[]>(
        'SELECT COALESCE(SUM(total_amount), 0) as codRevenue, COUNT(*) as codCount FROM orders WHERE payment_method = "cod" AND order_status != "cancelled"'
      );
      const [ordersRow] = await query<any[]>('SELECT COUNT(*) as totalOrders FROM orders');
      const [usersRow] = await query<any[]>('SELECT COUNT(*) as totalUsers FROM users');
      const [wishesRow] = await query<any[]>(
        'SELECT COUNT(*) as totalWishes FROM orders WHERE custom_wish IS NOT NULL AND custom_wish != ""'
      );
      const [pendingWishesRow] = await query<any[]>(
        'SELECT COUNT(*) as pendingInscriptions FROM orders WHERE order_status = "confirmed" AND custom_wish IS NOT NULL AND custom_wish != ""'
      );

      const recentOrders = await query<any[]>(`
        SELECT id, order_number, customer_name, customer_email, customer_phone,
               total_amount, payment_method, payment_status, razorpay_payment_id,
               order_status, custom_wish, wish_tag, created_at
        FROM orders
        ORDER BY created_at DESC
        LIMIT 10
      `);

      const products = await query<any[]>('SELECT id, name, price, stock_units FROM products ORDER BY price ASC');
      const lowStockProducts = products.filter((p) => Number(p.stock_units) <= 20);

      return {
        totalRevenue: Number(revenueRow.totalRevenue) || 0,
        paidRevenue: Number(paidRow.paidRevenue) || 0,
        paidCount: Number(paidRow.paidCount) || 0,
        codRevenue: Number(codRow.codRevenue) || 0,
        codCount: Number(codRow.codCount) || 0,
        totalOrders: Number(ordersRow.totalOrders) || 0,
        totalUsers: Number(usersRow.totalUsers) || 0,
        totalWishes: Number(wishesRow.totalWishes) || 0,
        pendingInscriptions: Number(pendingWishesRow.pendingInscriptions) || 0,
        products,
        lowStockProducts,
        recentOrders,
      };
    });

    const [dbHealth, razorpayCfg] = await Promise.all([
      checkDbHealth(),
      Promise.resolve(getRazorpayConfig()),
    ]);

    return NextResponse.json({
      success: true,
      stats: {
        ...stats,
        cache: getCacheStats(),
        db: dbHealth,
        razorpayConfigured: razorpayCfg.isConfigured,
        razorpayMode: razorpayCfg.keyId.startsWith('rzp_live_')
          ? 'live'
          : razorpayCfg.keyId.startsWith('rzp_test_')
          ? 'test'
          : 'not_configured',
      },
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
