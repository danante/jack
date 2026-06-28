import type { ReactNode } from 'react';

interface CrudListStateProps {
  loading: boolean;
  error: string | null;
  empty: boolean;
  emptyLabel: string;
  children: ReactNode;
}

/** Affiche les états chargement / erreur / vide d'une liste admin. */
export default function CrudListState({
  loading,
  error,
  empty,
  emptyLabel,
  children,
}: CrudListStateProps) {
  if (loading) {
    return <p className="py-10 text-center text-body-sm text-ink-400">Chargement…</p>;
  }
  if (error) {
    return (
      <p className="rounded-lg bg-error/10 px-4 py-3 text-body-sm text-error">{error}</p>
    );
  }
  if (empty) {
    return (
      <div className="rounded-lg border border-dashed border-sand-300 bg-cream-50 p-10 text-center text-body-sm text-ink-400">
        {emptyLabel}
      </div>
    );
  }
  return <>{children}</>;
}
