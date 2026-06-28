import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus, Trash2 } from 'lucide-react';
import AdminPageHeader from '@/admin/components/AdminPageHeader';
import CrudListState from '@/admin/components/CrudListState';
import ListRow from '@/admin/components/ListRow';
import FormModal from '@/admin/components/FormModal';
import LocalizedField from '@/admin/components/LocalizedField';
import Button from '@/components/ui/Button';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import { useToast } from '@/admin/components/Toast';
import { useConfirm } from '@/admin/components/ConfirmDialog';
import { useCrud } from '@/admin/lib/useCrud';
import {
  asLocalized,
  asLocalizedArray,
  emptyLocalized,
  errorMessage,
  slugRegex,
  toIntOrNull,
  toFloatOrNull,
  type LocalizedValue,
} from '@/admin/lib/helpers';
import {
  listTours,
  createTour,
  updateTour,
  deleteTour,
  setTourPublished,
  type Tour,
} from '@/admin/api/tours';

interface FormState {
  slug: string;
  title: LocalizedValue;
  summary: LocalizedValue;
  travellers: LocalizedValue;
  highlights: LocalizedValue[];
  duration_days: string;
  price_from: string;
  cover_image: string;
  sort_order: string;
  published: boolean;
}

const emptyForm = (): FormState => ({
  slug: '',
  title: emptyLocalized(),
  summary: emptyLocalized(),
  travellers: emptyLocalized(),
  highlights: [],
  duration_days: '',
  price_from: '',
  cover_image: '',
  sort_order: '0',
  published: false,
});

export default function Tours() {
  const toast = useToast();
  const confirm = useConfirm();
  const { items, loading, error, refresh } = useCrud<Tour>(listTours);

  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm());
    setErrors({});
    setOpen(true);
  };

  const openEdit = (t: Tour) => {
    setEditingId(t.id);
    setForm({
      slug: t.slug,
      title: asLocalized(t.title),
      summary: asLocalized(t.summary),
      travellers: asLocalized(t.travellers),
      highlights: asLocalizedArray(t.highlights),
      duration_days: t.duration_days?.toString() ?? '',
      price_from: t.price_from?.toString() ?? '',
      cover_image: t.cover_image ?? '',
      sort_order: t.sort_order.toString(),
      published: t.published,
    });
    setErrors({});
    setOpen(true);
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!slugRegex.test(form.slug)) e.slug = 'Slug invalide (minuscules et tirets).';
    if (!form.title.fr || !form.title.en) e.title = 'Le titre est requis en FR et EN.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        slug: form.slug,
        title: form.title,
        summary: form.summary,
        travellers: form.travellers,
        highlights: form.highlights.filter((h) => h.fr || h.en),
        duration_days: toIntOrNull(form.duration_days),
        price_from: toFloatOrNull(form.price_from),
        cover_image: form.cover_image || null,
        sort_order: toIntOrNull(form.sort_order) ?? 0,
        published: form.published,
      };
      if (editingId) {
        await updateTour(editingId, payload);
        toast('Circuit mis à jour.');
      } else {
        await createTour(payload);
        toast('Circuit créé.');
      }
      setOpen(false);
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (t: Tour) => {
    setBusyId(t.id);
    try {
      await setTourPublished(t.id, !t.published);
      toast(t.published ? 'Circuit dépublié.' : 'Circuit publié.');
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (t: Tour) => {
    const ok = await confirm({
      title: 'Supprimer le circuit',
      message: `Supprimer « ${asLocalized(t.title).fr || t.slug} » ? Cette action est irréversible.`,
      confirmLabel: 'Supprimer',
      danger: true,
    });
    if (!ok) return;
    try {
      await deleteTour(t.id);
      toast('Circuit supprimé.');
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    }
  };

  const updateHighlight = (index: number, value: LocalizedValue) => {
    setForm((f) => ({ ...f, highlights: f.highlights.map((h, i) => (i === index ? value : h)) }));
  };
  const addHighlight = () =>
    setForm((f) => ({ ...f, highlights: [...f.highlights, emptyLocalized()] }));
  const removeHighlight = (index: number) =>
    setForm((f) => ({ ...f, highlights: f.highlights.filter((_, i) => i !== index) }));

  return (
    <>
      <Helmet>
        <title>Circuits — Admin Mada Jack's Safari</title>
      </Helmet>

      <div className="mb-8 flex items-center justify-between gap-4">
        <AdminPageHeader title="Circuits" description="Itinéraires signature et voyages sur mesure." />
        <Button variant="primary" iconLeft={<Plus size={16} aria-hidden="true" />} onClick={openCreate}>
          Nouveau
        </Button>
      </div>

      <CrudListState
        loading={loading}
        error={error}
        empty={items.length === 0}
        emptyLabel="Aucun circuit pour l'instant."
      >
        <div className="flex flex-col gap-3">
          {items.map((t) => (
            <ListRow
              key={t.id}
              title={asLocalized(t.title).fr || t.slug}
              subtitle={`${t.slug}${t.duration_days ? ` · ${t.duration_days} j` : ''}`}
              published={t.published}
              busy={busyId === t.id}
              onTogglePublish={() => togglePublish(t)}
              onEdit={() => openEdit(t)}
              onDelete={() => remove(t)}
            />
          ))}
        </div>
      </CrudListState>

      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={save}
        saving={saving}
        title={editingId ? 'Modifier le circuit' : 'Nouveau circuit'}
      >
        <FormField label="Slug" htmlFor="t-slug" error={errors.slug} hint="Ex. western-expedition">
          <Input id="t-slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
        </FormField>
        <LocalizedField
          label="Titre"
          required
          error={errors.title}
          value={form.title}
          onChange={(title) => setForm({ ...form, title })}
        />
        <LocalizedField
          label="Résumé"
          multiline
          value={form.summary}
          onChange={(summary) => setForm({ ...form, summary })}
        />
        <LocalizedField
          label="Voyageurs"
          value={form.travellers}
          onChange={(travellers) => setForm({ ...form, travellers })}
        />

        {/* Temps forts (liste) */}
        <div>
          <div className="flex items-center justify-between">
            <p className="text-overline uppercase text-ink-600">Temps forts</p>
            <Button variant="ghost" size="sm" onClick={addHighlight} iconLeft={<Plus size={14} />}>
              Ajouter
            </Button>
          </div>
          <div className="mt-2 flex flex-col gap-3">
            {form.highlights.length === 0 && (
              <p className="text-body-sm text-ink-400">Aucun temps fort.</p>
            )}
            {form.highlights.map((h, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="grid flex-1 gap-2 sm:grid-cols-2">
                  <Input
                    value={h.fr}
                    placeholder="FR"
                    onChange={(e) => updateHighlight(i, { ...h, fr: e.target.value })}
                  />
                  <Input
                    value={h.en}
                    placeholder="EN"
                    onChange={(e) => updateHighlight(i, { ...h, en: e.target.value })}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeHighlight(i)}
                  aria-label="Retirer"
                  className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-md text-error hover:bg-error/10"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-4">
          <FormField label="Durée (jours)" htmlFor="t-duration">
            <Input
              id="t-duration"
              type="number"
              value={form.duration_days}
              onChange={(e) => setForm({ ...form, duration_days: e.target.value })}
            />
          </FormField>
          <FormField label="Prix dès (€)" htmlFor="t-price">
            <Input
              id="t-price"
              type="number"
              value={form.price_from}
              onChange={(e) => setForm({ ...form, price_from: e.target.value })}
            />
          </FormField>
          <FormField label="Image (public_id)" htmlFor="t-cover">
            <Input
              id="t-cover"
              value={form.cover_image}
              onChange={(e) => setForm({ ...form, cover_image: e.target.value })}
            />
          </FormField>
          <FormField label="Ordre" htmlFor="t-sort">
            <Input
              id="t-sort"
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
            />
          </FormField>
        </div>

        <label className="flex items-center gap-2 text-body-sm text-ink-900">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
          />
          Publié
        </label>
      </FormModal>
    </>
  );
}
