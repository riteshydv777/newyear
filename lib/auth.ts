import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { query } from './db';
import { cacheRemember } from './cache';

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_make_your_wish_key_2027';
const COOKIE_NAME = 'myw_auth_token';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  phone?: string;
  role: 'user' | 'admin' | 'delivery';
}

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signToken(user: AuthUser): string {
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: '30d' }
  );
}

export function verifyToken(token: string): AuthUser | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthUser;
  } catch {
    return null;
  }
}

export function isHttpsRequest(request: Request): boolean {
  const proto = request.headers.get('x-forwarded-proto');
  if (proto) return proto.includes('https');
  try {
    return new URL(request.url).protocol === 'https:';
  } catch {
    return false;
  }
}

export async function getAuthSession(): Promise<AuthUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;
    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload || !payload.id) return null;

    // Cache user lookup for 60s to avoid redundant MySQL hits on concurrent requests
    const user = await cacheRemember<AuthUser | null>(`user:session:${payload.id}`, 60, async () => {
      const users = await query<any[]>('SELECT id, name, email, phone, role FROM users WHERE id = ?', [payload.id]);
      if (!users || users.length === 0) return null;
      return users[0] as AuthUser;
    });

    return user;
  } catch {
    return null;
  }
}

export const AUTH_COOKIE_NAME = COOKIE_NAME;
