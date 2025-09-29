'use client';

import { useEffect } from 'react';
import { initEmailJS } from '@/lib/emailjs';

export function EmailJSProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initEmailJS();
  }, []);

  return <>{children}</>;
}