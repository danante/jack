import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ButtonVariant =
  | 'primary' // ambre — action de marque (inline)
  | 'whatsapp' // vert — bouton flottant uniquement
  | 'outline' // contour sur fond clair
  | 'outline-light' // contour sur fond sombre
  | 'ghost' // texte seul
  | 'light' // pastille claire sur fond sombre/coloré
  | 'danger'; // action destructive

export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  /** Rend un <Link> de React Router. */
  to?: string;
  /** Rend un <a> (lien externe ouvert dans un nouvel onglet si http). */
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  target?: string;
  rel?: string;
  'aria-label'?: string;
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60';

const sizes: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-body-sm',
  md: 'h-11 px-5 text-body-sm',
  lg: 'h-[3.25rem] px-7 text-body',
};

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-amber-500 text-paper hover:bg-amber-600',
  whatsapp: 'bg-whatsapp text-white hover:bg-whatsapp-dark',
  outline: 'border border-ink-900/20 text-ink-900 hover:bg-ink-900/5',
  'outline-light': 'border border-paper/35 text-paper hover:bg-paper/10',
  ghost: 'text-ink-900 hover:bg-ink-900/5',
  light: 'bg-paper text-ink-900 hover:bg-cream-200',
  danger: 'bg-error text-white hover:bg-error/90',
};

/** Bouton/lien polymorphe (button · <a> · <Link>) avec variantes et états. */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  fullWidth = false,
  loading = false,
  disabled = false,
  className,
  to,
  href,
  type = 'button',
  onClick,
  target,
  rel,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], fullWidth && 'w-full', className);

  const content = (
    <>
      {loading ? <Loader2 className="animate-spin" size={18} aria-hidden="true" /> : iconLeft}
      <span>{children}</span>
      {!loading && iconRight}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        aria-label={ariaLabel}
        target={target ?? (external ? '_blank' : undefined)}
        rel={rel ?? (external ? 'noopener noreferrer' : undefined)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
