import { Modal } from '@/shared/ui';
import styles from './CvModal.module.css';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
  cvUrl: string;
  previewUrl: string;
  ownerName: string;
}

/**
 * Aperçu du CV : une image de la page, affichée en entier au format A4
 * (plus de visionneuse PDF du navigateur). Clic sur l'image = PDF dans un nouvel onglet.
 */
export function CvModal({ open, onClose, cvUrl, previewUrl, ownerName }: CvModalProps) {
  return (
    <Modal open={open} onClose={onClose} label={`CV de ${ownerName}`} sheetClassName={styles.sheet}>
      <a href={cvUrl} target="_blank" rel="noopener noreferrer" className={styles.link} title="Ouvrir le PDF">
        <img className={styles.page} src={previewUrl} alt={`CV de ${ownerName}`} width={1655} height={2340} />
      </a>
    </Modal>
  );
}
