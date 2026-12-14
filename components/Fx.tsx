'use client';
import { useEffect } from 'react';

/* Runs the original animation code once the page has rendered. Pages use full
   page loads (plain <a> links) so every page starts fresh, exactly like the
   static site, and the curtain transition plays between pages. */
const pages: Record<string, () => Promise<{ default: () => void }>> = {
  work: () => import('@/lib/work'),
  services: () => import('@/lib/services'),
  about: () => import('@/lib/about'),
  contact: () => import('@/lib/contact'),
};

export default function Fx({ page }: { page: 'home' | 'work' | 'services' | 'about' | 'contact' }) {
  useEffect(() => {
    const w = window as unknown as { __zk?: boolean };
    if (w.__zk) return;
    w.__zk = true;
    (async () => {
      if (page === 'home') {
        (await import('@/lib/home')).default();
      } else {
        (await import('@/lib/site')).default();
        await pages[page]().then((m) => m.default());
      }
      (await import('@/lib/liquid')).default();
    })();
  }, [page]);
  return null;
}
