import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import ModalAttention from '../modals/ModalAttention';
import styles from './NoticesItem.module.css';

export default function NoticesItem({ notice, onFavoriteToggle, isFavorite }) {
  const { currentUser } = useAuth();
  const [showAttentionModal, setShowAttentionModal] = useState(false);

  // NOTICE ID'yi kontrol et
  const noticeId = notice._id || notice.id;
  console.log('Notice item:', { notice, noticeId });

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR');
  };

  const handleFavoriteClick = () => {
    if (!currentUser) {
      setShowAttentionModal(true);
      return;
    }
    onFavoriteToggle(noticeId);
  };

  const handleLearnMore = () => {
    if (!currentUser) {
      setShowAttentionModal(true);
      return;
    }
    console.log('Open notice details:', notice);
  };

  return (
    <>
      <article className={styles.noticeItem}>
        <img 
          src={notice.imgUrl || notice.imgURL || '/default-pet.jpg'} 
          alt={notice.title} 
          className={styles.noticeImage} 
        />
        
        <div className={styles.noticeContent}>
          <div className={styles.noticeHeader}>
            <h3 className={styles.noticeTitle}>{notice.title || 'No title'}</h3>
            <button 
              onClick={handleFavoriteClick}
              className={`${styles.favoriteBtn} ${isFavorite ? styles.active : ''}`}
            >
              ♥️
            </button>
          </div>
          
          <div className={styles.noticeDetails}>
            <p><strong>Name:</strong> {notice.name || 'Unknown'}</p>
            <p><strong>Birthday:</strong> {formatDate(notice.birthday)}</p>
            <p><strong>Gender:</strong> {
              notice.sex === 'male' ? 'Male' : 
              notice.sex === 'female' ? 'Female' : 
              'Unknown'
            }</p>
            <p><strong>Species:</strong> {notice.species || 'Unknown'}</p>
            <p><strong>Category:</strong> {notice.category || 'Unknown'}</p>
          </div>
          
          <p className={styles.noticeComment}>{notice.comment || 'No description'}</p>
          
          <button onClick={handleLearnMore} className={styles.learnMoreBtn}>
            Learn more →
          </button>
        </div>
      </article>

      {/* Modal */}
      {showAttentionModal && (
        <ModalAttention onClose={() => setShowAttentionModal(false)} />
      )}
    </>
  );
}