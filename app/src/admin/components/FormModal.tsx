import type { ReactNode } from 'react';
import Modal from '@/admin/components/Modal';
import Button from '@/components/ui/Button';

interface FormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  title: string;
  saving?: boolean;
  submitLabel?: string;
  children: ReactNode;
}

/** Modale de formulaire avec actions Annuler / Enregistrer. */
export default function FormModal({
  open,
  onClose,
  onSubmit,
  title,
  saving,
  submitLabel = 'Enregistrer',
  children,
}: FormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Annuler
          </Button>
          <Button variant="primary" onClick={onSubmit} loading={saving}>
            {submitLabel}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">{children}</div>
    </Modal>
  );
}
