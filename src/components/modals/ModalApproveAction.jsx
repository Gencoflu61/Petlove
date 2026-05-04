import styles from './ModalApproveAction.module.css';
import { useEffect } from 'react';
export default function ModalApproveAction({ onConfirm, onCancel, title = "Confirm", message = "Are you sure?" }) {
  // Escape tuşuna basınca kapat
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        onCancel();
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onCancel]);

  // Backdrop'a tıklayınca kapat
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={handleBackdropClick}>
      <div className={styles.modalContent}>
        <button className={styles.closeBtn} onClick={onCancel}>✕</button>
        
        <h3 className={styles.modalTitle}>{title}</h3>
        <p className={styles.modalMessage}>{message}</p>
        
        <div className={styles.modalButtons}>
          <button className={styles.cancelBtn} onClick={onCancel}>
            Cancel
          </button>
          <button className={styles.confirmBtn} onClick={onConfirm}>
            Yes
          </button>
        </div>
      </div>
    </div>
  );
}