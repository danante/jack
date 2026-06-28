import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import type { LocalizedValue } from '@/admin/lib/helpers';

interface LocalizedFieldProps {
  label: string;
  value: LocalizedValue;
  onChange: (value: LocalizedValue) => void;
  required?: boolean;
  error?: string;
  multiline?: boolean;
}

/** Champ bilingue : deux entrées FR / EN pour un champ traduit. */
export default function LocalizedField({
  label,
  value,
  onChange,
  required,
  error,
  multiline,
}: LocalizedFieldProps) {
  return (
    <div>
      <p className="text-overline uppercase text-ink-600">
        {label}
        {required && ' *'}
      </p>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-body-sm text-ink-400">
          FR
          {multiline ? (
            <Textarea
              rows={3}
              value={value.fr}
              onChange={(e) => onChange({ ...value, fr: e.target.value })}
            />
          ) : (
            <Input value={value.fr} onChange={(e) => onChange({ ...value, fr: e.target.value })} />
          )}
        </label>
        <label className="flex flex-col gap-1 text-body-sm text-ink-400">
          EN
          {multiline ? (
            <Textarea
              rows={3}
              value={value.en}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
            />
          ) : (
            <Input value={value.en} onChange={(e) => onChange({ ...value, en: e.target.value })} />
          )}
        </label>
      </div>
      {error && <p className="mt-1 text-body-sm text-error">{error}</p>}
    </div>
  );
}
