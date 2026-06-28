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
import { useToast } from '@/admin/components/Toast';
import { useConfirm } from '@/admin/components/ConfirmDialog';
import { useCrud } from '@/admin/lib/useCrud';
import {
  asLocalized,
  emptyLocalized,
  errorMessage,
  slugRegex,
  toIntOrNull,
  type LocalizedValue,
} from '@/admin/lib/helpers';
import {
  listDestinations,
  createDestination,
  updateDestination,
  deleteDestination,
  setDestinationPublished,
  type Destination,
} from '@/admin/api/destinations';

interface FormState {
  slug: string;
  name: LocalizedValue;
  region: LocalizedValue;
  summary: LocalizedValue;
  cover_image: string;
  photos: string;
  featured: boolean;
  sort_order: string;
  published: boolean;
}

const emptyForm = (): FormState => ({
  slug: '',
  name: emptyLocalized(),
  region: emptyLocalized(),
  summary: emptyLocalized(),
  cover_image: '',
  photos: '',
  featured: false,
  sort_order: '0',
  published: false,
});

export default function Destinations() {
  const toast = useToast();
  const confirm = useConfirm();
  const { items, loading, error, refresh } = useCrud<Destination>(listDestinations);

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

  const openEdit = (d: Destination) => {
    setEditingId(d.id);
    setForm({
      slug: d.slug,
      name: asLocalized(d.name),
      region: asLocalized(d.region),
      summary: asLocalized(d.summary),
      cover_image: d.cover_image ?? '',
      photos: d.photos?.toString() ?? '',
      featured: d.featured,
      sort_order: d.sort_order.toString(),
      published: d.published,
    });
    setErrors({});
    setOpen(true);
  };

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!slugRegex.test(form.slug)) e.slug = 'Slug invalide (minuscules et tirets).';
    if (!form.name.fr || !form.name.en) e.name = 'Le nom est requis en FR et EN.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const save = async () => {
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = {
        slug: form.slug,
        name: form.name,
        region: form.region,
        summary: form.summary,
        cover_image: form.cover_image || null,
        photos: toIntOrNull(form.photos),
        featured: form.featured,
        sort_order: toIntOrNull(form.sort_order) ?? 0,
        published: form.published,
      };
      if (editingId) {
        await updateDestination(editingId, payload);
        toast('Destination mise à jour.');
      } else {
        await createDestination(payload);
        toast('Destination créée.');
      }
      setOpen(false);
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (d: Destination) => {
    setBusyId(d.id);
    try {
      await setDestinationPublished(d.id, !d.published);
      toast(d.published ? 'Destination dépubliée.' : 'Destination publiée.');
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setBusyId(null);
    }
  };

  const remove = async (d: Destination) => {
    const ok = await confirm({
      title: 'Supprimer la destination',
      message: `Supprimer « ${asLocalized(d.name).fr || d.slug} » ? Cette action est irréversible.`,
      confirmLabel: 'Supprimer',
      danger: true,
    });
    if (!ok) return;
    try {
      await deleteDestination(d.id);
      toast('Destination supprimée.');
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    }
  };

  return (
    <>
      <Helmet>
        <title>Destinations — Admin Mada Jack's Safari</title>
      </Helmet>

      <div className="mb-8 flex items-center justify-between gap-4">
        <AdminPageHeader title="Destinations" description="Régions et lieux phares de Madagascar." />
        <Button variant="primary" iconLeft={<Plus size={16} aria-hidden="true" />} onClick={openCreate}>
          Nouvelle
        </Button>
      </div>

      <CrudListState
        loading={loading}
        error={error}
        empty={items.length === 0}
        emptyLabel="Aucune destination pour l'instant."
      >
        <div className="flex flex-col gap-3">
          {items.map((d) => (
            <ListRow
              key={d.id}
              title={asLocalized(d.name).fr || d.slug}
              subtitle={d.slug}
              published={d.published}
              busy={busyId === d.id}
              onTogglePublish={() => togglePublish(d)}
              onEdit={() => openEdit(d)}
              onDelete={() => remove(d)}
            />
          ))}
        </div>
      </CrudListState>

      <FormModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={save}
        saving={saving}
        title={editingId ? 'Modifier la destination' : 'Nouvelle destination'}
      >
        <FormField label="Slug" htmlFor="d-slug" error={errors.slug} hint="Ex. avenue-baobabs">
          <Input id="d-slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
        </FormField>
        <LocalizedField
          label="Nom"
          required
          error={errors.name}
          value={form.name}
          onChange={(name) => setForm({ ...form, name })}
        />
        <LocalizedField
          label="Région"
          value={form.region}
          onChange={(region) => setForm({ ...form, region })}
        />
        <LocalizedField
          label="Résumé"
          multiline
          value={form.summary}
          onChange={(summary) => setForm({ ...form, summary })}
        />
        <div className="grid gap-5 sm:grid-cols-3">
          <FormField label="Image (public_id)" htmlFor="d-cover">
            <Input
              id="d-cover"
              value={form.cover_image}
              onChange={(e) => setForm({ ...form, cover_image: e.target.value })}
            />
          </FormField>
          <FormField label="Nb photos" htmlFor="d-photos">
            <Input
              id="d-photos"
              type="number"
              value={form.photos}
              onChange={(e) => setForm({ ...form, photos: e.target.value })}
            />
          </FormField>
          <FormField label="Ordre" htmlFor="d-sort">
            <Input
              id="d-sort"
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
            />
          </FormField>
        </div>
        <div className="flex flex-wrap gap-6">
          <label className="flex items-center gap-2 text-body-sm text-ink-900">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            Mise en avant
          </label>
          <label className="flex items-center gap-2 text-body-sm text-ink-900">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
            />
            Publiée
          </label>
        </div>
      </FormModal>
    </>
  );
}
