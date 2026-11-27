import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { cacheRemember } from '@/lib/cache';

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    // Cache admin dashboard stats for 30s to prevent spamming 7 SQL aggregations
    const stats = await cacheRemember('stats:admin', 30, async () => {
      const [revenueRow] = await query<any[]>('SELECT COALESCE(SUM(total_amount), 0) as totalRevenue FROM orders WHERE payment_status = "paid" OR payment_method = "cod"');
      const [ordersRow] = await query<any[]>('SELECT COUNT(*) as totalOrders FROM orders');
      const [usersRow] = await query<any[]>('SELECT COUNT(*) as totalUsers FROM users WHERE role = "user"');
      const [wishesRow] = await query<any[]>('SELECT COUNT(*) as totalWishes FROM orders WHERE custom_wish IS NOT NULL AND custom_wish != ""');
      const [pendingWishesRow] = await query<any[]>('SELECT COUNT(*) as pendingInscriptions FROM orders WHERE order_status = "confirmed" AND custom_wish IS NOT NULL');

      const recentOrders = await query<any[]>(`
        SELECT id, order_number, customer_name, customer_email, customer_phone,
               total_amount, payment_method, payment_status, order_status, custom_wish, wish_tag, created_at
        FROM orders
        ORDER BY created_at DESC
        LIMIT 10
      `);

      const products = await query<any[]>('SELECT id, name, price, stock_units FROM products');

      return {
        totalRevenue: Number(revenueRow.totalRevenue) || 0,
        totalOrders: Number(ordersRow.totalOrders) || 0,
        totalUsers: Number(usersRow.totalUsers) || 0,
        totalWishes: Number(wishesRow.totalWishes) || 0,
        pendingInscriptions: Number(pendingWishesRow.pendingInscriptions) || 0,
        products,
        recentOrders,
      };
    });

    return NextResponse.json({
      success: true,
      stats,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
