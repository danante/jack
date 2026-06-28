import type { SelectHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/** Menu déroulant stylé. */
export default function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'h-12 w-full rounded-md border border-sand-300 bg-cream-50 px-4 text-body text-ink-900 transition-colors focus:border-amber-500',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
