import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { comparePassword, signToken, AUTH_COOKIE_NAME, isHttpsRequest } from '@/lib/auth';
import { rateLimit, getClientIp } from '@/lib/rate-limit';

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const rl = await rateLimit(clientIp, 'auth_login', 10, 60);
    if (!rl.success) {
      return NextResponse.json(
        { error: 'Too many login attempts. Please wait 1 minute before trying again.' },
        { status: 429 }
      );
    }

    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const cleanEmail = String(email).trim().toLowerCase();

    const users = await query<any[]>(
      'SELECT id, name, email, password_hash, phone, role FROM users WHERE email = ?',
      [cleanEmail]
    );

    if (users.length === 0) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const userRecord = users[0];
    const passwordMatch = await comparePassword(password, userRecord.password_hash);

    if (!passwordMatch) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const user = {
      id: userRecord.id,
      name: userRecord.name,
      email: userRecord.email,
      phone: userRecord.phone,
      role: userRecord.role as 'user' | 'admin' | 'delivery',
    };

    const token = signToken(user);

    const response = NextResponse.json({
      success: true,
      user,
      message:
        user.role === 'admin'
          ? 'Welcome back, Administrator!'
          : user.role === 'delivery'
          ? `Welcome back, Rider ${user.name}!`
          : `Welcome back, ${user.name}!`,
    });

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
    console.error('Login error:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
