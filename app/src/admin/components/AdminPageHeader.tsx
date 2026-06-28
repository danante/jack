interface AdminPageHeaderProps {
  title: string;
  description?: string;
}

/** En-tête de page admin (titre + description). */
export default function AdminPageHeader({ title, description }: AdminPageHeaderProps) {
  return (
    <header className="mb-8">
      <h1 className="font-serif text-h1 text-ink-900">{title}</h1>
      {description && <p className="mt-2 text-body text-ink-600">{description}</p>}
    </header>
  );
}
