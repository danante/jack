import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Plus } from 'lucide-react';
import AdminPageHeader from '@/admin/components/AdminPageHeader';
import CrudListState from '@/admin/components/CrudListState';
import ListRow from '@/admin/components/ListRow';
import FormModal from '@/admin/components/FormModal';
import LocalizedField from '@/admin/components/LocalizedField';
import Button from '@/components/ui/Button';
import FormField from '@/components/ui/FormField';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { useToast } from '@/admin/components/Toast';
import { useConfirm } from '@/admin/components/ConfirmDialog';
import { useCrud } from '@/admin/lib/useCrud';
import {
  asLocalized,
  emptyLocalized,
  errorMessage,
  toIntOrNull,
  type LocalizedValue,
} from '@/admin/lib/helpers';
import {
  listReviews,
  createReview,
  updateReview,
  deleteReview,
  setReviewPublished,
  type Review,
} from '@/admin/api/reviews';
import { listTours, type Tour } from '@/admin/api/tours';

interface FormState {
  author: string;
  location: string;
  quote: LocalizedValue;
  meta: LocalizedValue;
  rating: string;
  tour_id: string;
  sort_order: string;
  published: boolean;
}

const emptyForm = (): FormState => ({
  author: '',
  location: '',
  quote: emptyLocalized(),
  meta: emptyLocalized(),
  rating: '5',
  tour_id: '',
  sort_order: '0',
  published: false,
});

export default function Reviews() {
  const toast = useToast();
  const confirm = useConfirm();
  const { items, loading, error, refresh } = useCrud<Review>(listReviews);
  const { items: tours } = useCrud<Tour>(listTours);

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

  const openEdit = (r: Review) => {
    setEditingId(r.id);
    setForm({
      author: r.author,
      location: r.location ?? '',
      quote: asLocalized(r.quote),
      meta: asLocalized(r.meta),
      rating: r.rating.toString(),
      tour_id: r.tour_id ?? '',
      sort_order: r.sort_order.toString(),
      published: r.published,
    });
    setErrors({});
    setOpen(true);
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.author.trim()) e.author = "L'auteur est requis.";
    if (!form.quote.fr || !form.quote.en) e.quote = 'La citation est requise en FR et EN.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        author: form.author.trim(),
        location: form.location || null,
        quote: form.quote,
        meta: form.meta,
        rating: toIntOrNull(form.rating) ?? 5,
        tour_id: form.tour_id || null,
        sort_order: toIntOrNull(form.sort_order) ?? 0,
        published: form.published,
      };
      if (editingId) {
        await updateReview(editingId, payload);
        toast('Avis mis à jour.');
      } else {
        await createReview(payload);
        toast('Avis créé.');
      }
      setOpen(false);
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (r: Review) => {
    setBusyId(r.id);
    try {
      await setReviewPublished(r.id, !r.published);
      toast(r.published ? 'Avis dépublié.' : 'Avis publié.');
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (r: Review) => {
    const ok = await confirm({
      title: "Supprimer l'avis",
      message: `Supprimer l'avis de « ${r.author} » ? Cette action est irréversible.`,
      confirmLabel: 'Supprimer',
      danger: true,
    });
    if (!ok) return;
    try {
      await deleteReview(r.id);
      toast('Avis supprimé.');
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    }
  };

  return (
    <>
      <Helmet>
        <title>Avis — Admin Mada Jack's Safari</title>
      </Helmet>

      <div className="mb-8 flex items-center justify-between gap-4">
        <AdminPageHeader title="Avis" description="Témoignages des voyageurs." />
        <Button variant="primary" iconLeft={<Plus size={16} aria-hidden="true" />} onClick={openCreate}>
          Nouvel avis
        </Button>
      </div>

      <CrudListState
        loading={loading}
        error={error}
        empty={items.length === 0}
        emptyLabel="Aucun avis pour l'instant."
      >
        <div className="flex flex-col gap-3">
          {items.map((r) => (
            <ListRow
              key={r.id}
              title={r.author}
              subtitle={`${'★'.repeat(r.rating)}${r.location ? ` · ${r.location}` : ''}`}
              published={r.published}
              busy={busyId === r.id}
              onTogglePublish={() => togglePublish(r)}
              onEdit={() => openEdit(r)}
              onDelete={() => remove(r)}
            />
          ))}
        </div>
      </CrudListState>

      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={save}
        saving={saving}
        title={editingId ? "Modifier l'avis" : 'Nouvel avis'}
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField label="Auteur" htmlFor="r-author" error={errors.author}>
            <Input
              id="r-author"
              value={form.author}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
            />
          </FormField>
          <FormField label="Lieu" htmlFor="r-location" hint="Ex. Paris, France">
            <Input
              id="r-location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </FormField>
        </div>

        <LocalizedField
          label="Citation"
          required
          multiline
          error={errors.quote}
          value={form.quote}
          onChange={(quote) => setForm({ ...form, quote })}
        />
        <LocalizedField
          label="Contexte (ville · circuit · mois)"
          value={form.meta}
          onChange={(meta) => setForm({ ...form, meta })}
        />

        <div className="grid gap-5 sm:grid-cols-3">
          <FormField label="Note" htmlFor="r-rating">
            <Select
              id="r-rating"
              value={form.rating}
              onChange={(e) => setForm({ ...form, rating: e.target.value })}
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} ★
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label="Circuit lié" htmlFor="r-tour">
            <Select
              id="r-tour"
              value={form.tour_id}
              onChange={(e) => setForm({ ...form, tour_id: e.target.value })}
            >
              <option value="">— Aucun —</option>
              {tours.map((t) => (
                <option key={t.id} value={t.id}>
                  {asLocalized(t.title).fr || t.slug}
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label="Ordre" htmlFor="r-sort">
            <Input
              id="r-sort"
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
