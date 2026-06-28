import type { TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

/** Zone de texte stylée. */
export default function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'w-full rounded-md border border-sand-300 bg-cream-50 px-4 py-3 text-body text-ink-900 placeholder:text-ink-400 transition-colors focus:border-amber-500',
        className,
      )}
      {...props}
    />
  );
}
