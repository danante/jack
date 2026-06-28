import { useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Upload, Trash2 } from 'lucide-react';
import AdminPageHeader from '@/admin/components/AdminPageHeader';
import CrudListState from '@/admin/components/CrudListState';
import Button from '@/components/ui/Button';
import { useToast } from '@/admin/components/Toast';
import { useConfirm } from '@/admin/components/ConfirmDialog';
import { useCrud } from '@/admin/lib/useCrud';
import { errorMessage } from '@/admin/lib/helpers';
import {
  listMedia,
  createMedia,
  deleteMedia,
  uploadToCloudinary,
  type Media as MediaRow,
} from '@/admin/api/media';

export default function Media() {
  const toast = useToast();
  const confirm = useConfirm();
  const { items, loading, error, refresh } = useCrud<MediaRow>(listMedia);
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        const result = await uploadToCloudinary(file);
        await createMedia({
          public_id: result.publicId,
          url: result.url,
          type: result.type,
          width: result.width,
          height: result.height,
        });
      }
      toast('Média(s) importé(s).');
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const remove = async (m: MediaRow) => {
    const ok = await confirm({
      title: 'Supprimer le média',
      message: 'Retirer ce média de la bibliothèque ? (le fichier reste sur Cloudinary).',
      confirmLabel: 'Supprimer',
      danger: true,
    });
    if (!ok) return;
    try {
      await deleteMedia(m.id);
      toast('Média supprimé.');
      await refresh();
    } catch (e) {
      toast(errorMessage(e), 'error');
    }
  };

  return (
    <>
      <Helmet>
        <title>Médias — Admin Mada Jack's Safari</title>
      </Helmet>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <AdminPageHeader title="Médias" description="Photos et vidéos (Cloudinary)." />
        <div>
          <input
            ref={inputRef}
            type="file"
            accept="image/*,video/*"
            multiple
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />
          <Button
            variant="primary"
            iconLeft={<Upload size={16} aria-hidden="true" />}
            loading={uploading}
            onClick={() => inputRef.current?.click()}
          >
            Importer
          </Button>
        </div>
      </div>

      <CrudListState
        loading={loading}
        error={error}
        empty={items.length === 0}
        emptyLabel="Aucun média pour l'instant."
      >
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((m) => (
            <div
              key={m.id}
              className="group relative overflow-hidden rounded-lg border border-sand-300 bg-cream-50"
            >
              <div className="aspect-[4/3] bg-forest-800">
                {m.url && m.type === 'video' ? (
                  <video src={m.url} className="h-full w-full object-cover" muted />
                ) : m.url ? (
                  <img
                    src={m.url}
                    alt={m.public_id}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2">
                <span className="truncate text-body-sm text-ink-600">{m.public_id}</span>
                <button
                  type="button"
                  onClick={() => remove(m)}
                  aria-label="Supprimer"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-error hover:bg-error/10"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </CrudListState>
    </>
  );
}
