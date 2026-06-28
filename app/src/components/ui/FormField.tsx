import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
  hint?: string;
  error?: string;
  className?: string;
}

/** Enveloppe un champ de formulaire : label au-dessus + contenu + aide/erreur. */
export default function FormField({
  label,
  htmlFor,
  children,
  hint,
  error,
  className,
}: FormFieldProps) {
  return (
    <div className={cn('flex flex-col', className)}>
      <label htmlFor={htmlFor} className="text-overline uppercase text-ink-600">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p className="mt-1.5 text-body-sm text-error">{error}</p>
      ) : (
        hint && <p className="mt-1.5 text-body-sm text-ink-400">{hint}</p>
      )}
    </div>
  );
}
