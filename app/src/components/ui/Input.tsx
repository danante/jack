import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

const fieldClasses =
  'h-12 w-full rounded-md border border-sand-300 bg-cream-50 px-4 text-body text-ink-900 placeholder:text-ink-400 transition-colors focus:border-amber-500';

/** Champ texte stylé (16px → pas de zoom auto iOS). */
export default function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldClasses, className)} {...props} />;
}
