// Alias de type (et non interface) pour rester assignable à `Json` (signature d'index implicite).
export type LocalizedValue = { fr: string; en: string };

export const emptyLocalized = (): LocalizedValue => ({ fr: '', en: '' });

/** Convertit un jsonb inconnu en { fr, en } sûr pour les formulaires. */
export function asLocalized(json: unknown): LocalizedValue {
  if (json && typeof json === 'object' && !Array.isArray(json)) {
    const o = json as Record<string, unknown>;
    return {
      fr: typeof o.fr === 'string' ? o.fr : '',
      en: typeof o.en === 'string' ? o.en : '',
    };
  }
  return emptyLocalized();
}

/** Convertit un jsonb tableau en liste de { fr, en }. */
export function asLocalizedArray(json: unknown): LocalizedValue[] {
  return Array.isArray(json) ? json.map(asLocalized) : [];
}

export function toIntOrNull(v: string): number | null {
  const n = parseInt(v, 10);
  return Number.isNaN(n) ? null : n;
}

export function toFloatOrNull(v: string): number | null {
  const n = parseFloat(v);
  return Number.isNaN(n) ? null : n;
}

/** slug en minuscules, mots séparés par des tirets. */
export const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function errorMessage(e: unknown): string {
  return e instanceof Error ? e.message : 'Une erreur est survenue.';
}
