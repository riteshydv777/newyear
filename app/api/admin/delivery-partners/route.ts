import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { getAuthSession, hashPassword } from '@/lib/auth';
import { cacheDel } from '@/lib/cache';

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const partners = await query<any[]>(`
      SELECT
        u.id,
        u.name,
        u.email,
        u.phone,
        u.created_at,
        SUM(CASE WHEN o.id IS NOT NULL AND o.order_status NOT IN ('delivered', 'cancelled') THEN 1 ELSE 0 END) as active_tasks,
        SUM(CASE WHEN o.order_status = 'delivered' THEN 1 ELSE 0 END) as completed_deliveries,
        COALESCE(SUM(CASE WHEN o.order_status = 'delivered' AND o.payment_method = 'cod' THEN o.total_amount ELSE 0 END), 0) as cod_collected
      FROM users u
      LEFT JOIN orders o ON o.delivery_partner_id = u.id
      WHERE u.role = 'delivery'
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);

    return NextResponse.json({ success: true, partners });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { name, email, phone, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }

    if (String(password).length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const existing = await query<any[]>('SELECT id FROM users WHERE email = ?', [cleanEmail]);
    if (existing.length > 0) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Use a different email.' },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(String(password));
    const result = await query<any>(
      'INSERT INTO users (name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, ?)',
      [String(name).trim(), cleanEmail, passwordHash, phone ? String(phone).trim() : null, 'delivery']
    );

    await cacheDel('stats:admin');

    return NextResponse.json({
      success: true,
      partner: {
        id: result.insertId,
        name: String(name).trim(),
        email: cleanEmail,
        phone: phone ? String(phone).trim() : null,
      },
      message: `Delivery partner "${String(name).trim()}" created! Share their email & password with them.`,
    });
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

    const { id, name, phone, password } = await request.json();
    if (!id) {
      return NextResponse.json({ error: 'Partner ID is required' }, { status: 400 });
    }

    let passwordHash: string | null = null;
    if (password && String(password).length >= 6) {
      passwordHash = await hashPassword(String(password));
    }

    await query(
      `UPDATE users SET
        name = COALESCE(?, name),
        phone = COALESCE(?, phone),
        password_hash = COALESCE(?, password_hash)
       WHERE id = ? AND role = 'delivery'`,
      [name ? String(name).trim() : null, phone ? String(phone).trim() : null, passwordHash, id]
    );

    await cacheDel(`user:session:${id}`);
    return NextResponse.json({ success: true, message: 'Delivery partner updated successfully' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getAuthSession();
    if (!session || session.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ error: 'Partner ID is required' }, { status: 400 });
    }

    // Unassign unfinished orders before removing partner account
    await query(
      "UPDATE orders SET delivery_partner_id = NULL WHERE delivery_partner_id = ? AND order_status != 'delivered'",
      [id]
    );
    await query("DELETE FROM users WHERE id = ? AND role = 'delivery'", [id]);
    await Promise.allSettled([cacheDel(`user:session:${id}`), cacheDel('stats:admin')]);

    return NextResponse.json({ success: true, message: 'Delivery partner removed' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
