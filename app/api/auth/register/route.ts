import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { hashPassword, signToken, AUTH_COOKIE_NAME, isHttpsRequest } from '@/lib/auth';
import { cacheDel } from '@/lib/cache';

export async function POST(request: Request) {
  try {
    const { name, email, password, phone } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email and password are required' }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    const existing = await query<any[]>('SELECT id FROM users WHERE email = ?', [cleanEmail]);
    if (existing.length > 0) {
      return NextResponse.json({ error: 'An account with this email already exists. Please log in.' }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);

    const result = await query<any>(
      'INSERT INTO users (name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, ?)',
      [String(name).trim(), cleanEmail, passwordHash, phone ? String(phone).trim() : null, 'user']
    );

    const user = {
      id: result.insertId,
      name: String(name).trim(),
      email: cleanEmail,
      phone: phone ? String(phone).trim() : undefined,
      role: 'user' as const,
    };

    await cacheDel('stats:admin');
    const token = signToken(user);

    const response = NextResponse.json({ success: true, user, message: 'Account created successfully!' });
    response.cookies.set({
      name: AUTH_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: isHttpsRequest(request),
      sameSite: 'lax',
      path: '/',
      maxAge: 30 * 24 * 60 * 60,
    });

    return response;
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
