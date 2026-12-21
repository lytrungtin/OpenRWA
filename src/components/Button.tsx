import { ReactNode } from 'react';
import { Link } from '@/i18n/routing';

type Variant = 'primary' | 'ghost' | 'outline';
const styles: Record<Variant, string> = {
  primary: 'bg-copperDeep text-white hover:brightness-110 border border-copperDeep',
  ghost: 'bg-surface text-text border border-border hover:border-copper',
  outline: 'bg-transparent text-copper border border-copper hover:bg-copper/10',
};

/**
 * `external` renders a plain anchor that opens in a new tab (GitHub, docs).
 * Internal routes keep the locale-aware Link.
 */
export function Button({
  href,
  children,
  variant = 'primary',
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
}) {
  const className = `inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium transition ${styles[variant]}`;
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
