'use client';

import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';
import { AuthProvider } from '@/components/auth/auth-provider';
import { CartProvider } from '@/components/cart/cart-provider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
