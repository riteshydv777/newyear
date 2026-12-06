import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession } from '@/lib/auth';
import { cacheDel } from '@/lib/cache';

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const users = await query<any[]>(`
      SELECT 
        u.id,
        u.name,
        u.email,
        u.phone,
        u.role,
        u.created_at,
        COUNT(o.id) as orders_count,
        COALESCE(SUM(o.total_amount), 0) as total_spent
      FROM users u
      LEFT JOIN orders o ON (o.user_id = u.id OR o.customer_email = u.email)
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);

    return NextResponse.json({ success: true, users });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { userId, role } = await request.json();
    if (!userId || (role !== 'user' && role !== 'admin')) {
      return NextResponse.json({ error: 'Valid userId and role required' }, { status: 400 });
    }

    if (Number(userId) === session.id && role !== 'admin') {
      return NextResponse.json({ error: 'You cannot demote your own admin account' }, { status: 400 });
    }

    await query('UPDATE users SET role = ? WHERE id = ?', [role, userId]);
    await Promise.allSettled([
      cacheDel(`user:session:${userId}`),
      cacheDel('stats:admin'),
    ]);

    return NextResponse.json({ success: true, message: `User role updated to ${role}` });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
