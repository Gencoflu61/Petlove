import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './ModalAttention.module.css';

export default function ModalAttention({ onClose }) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className={styles.modalOverlay} onClick={handleBackdropClick}>
      <div className={styles.modalContent}>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>
        
        <div className={styles.warningIcon}>⚠️</div>
        <h3 className={styles.modalTitle}>Attention!</h3>
        <p className={styles.modalMessage}>
          Please login or register to use this feature.
        </p>
        
        <div className={styles.modalButtons}>
          <Link to="/login" className={styles.loginBtn} onClick={onClose}>
            Login
          </Link>
          <Link to="/register" className={styles.registerBtn} onClick={onClose}>
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}