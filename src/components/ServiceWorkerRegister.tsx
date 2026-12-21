'use client';

import { useEffect } from 'react';

/** Registers the minimal service worker that makes the site installable. */
export default function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Install prompt simply stays unavailable if registration fails.
    });
  }, []);
  return null;
}
