'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
};

/**
 * Chrome/Edge install button. Hidden when the browser has no install prompt
 * (already installed, iOS, or unsupported). On iOS there is no prompt API, so
 * the button stays hidden and the user adds it from the Share sheet.
 */
export default function InstallPwaButton({ className, variant = 'nav' }: { className?: string; variant?: 'nav' | 'hero' }) {
  const t = useTranslations('nav');
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) {
      setInstalled(true);
      return;
    }
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (installed || !deferred) return null;

  const base =
    variant === 'hero'
      ? 'inline-flex items-center justify-center rounded-lg border border-copper px-5 py-2.5 text-sm font-medium text-copper transition hover:bg-copper/10'
      : 'rounded-lg border border-copper px-3 py-2 text-sm text-copper hover:bg-copper/10';

  return (
    <button
      type="button"
      className={className ? `${base} ${className}` : base}
      onClick={async () => {
        await deferred.prompt();
        const choice = await deferred.userChoice;
        if (choice.outcome === 'accepted') setInstalled(true);
        setDeferred(null);
      }}
    >
      {t('install')}
    </button>
  );
}
