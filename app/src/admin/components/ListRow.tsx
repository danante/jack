import { Eye, EyeOff, Pencil, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ListRowProps {
  title: string;
  subtitle?: string;
  published: boolean;
  busy?: boolean;
  onTogglePublish: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

/** Ligne de liste admin : titre + statut + actions (publier / éditer / supprimer). */
export default function ListRow({
  title,
  subtitle,
  published,
  busy,
  onTogglePublish,
  onEdit,
  onDelete,
}: ListRowProps) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-sand-300 bg-cream-50 px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="truncate font-serif text-body-lg text-ink-900">{title}</p>
        {subtitle && <p className="truncate text-body-sm text-ink-400">{subtitle}</p>}
      </div>

      <span
        className={cn(
          'shrink-0 rounded-full px-2.5 py-1 text-body-sm font-medium',
          published ? 'bg-success/10 text-success' : 'bg-ink-400/10 text-ink-600',
        )}
      >
        {published ? 'Publié' : 'Brouillon'}
      </span>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={onTogglePublish}
          disabled={busy}
          aria-label={published ? 'Dépublier' : 'Publier'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-600 hover:bg-ink-900/5 disabled:opacity-50"
        >
          {published ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
        <button
          type="button"
          onClick={onEdit}
          aria-label="Modifier"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-ink-600 hover:bg-ink-900/5"
        >
          <Pencil size={18} />
        </button>
        <button
          type="button"
          onClick={onDelete}
          aria-label="Supprimer"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-error hover:bg-error/10"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
}
