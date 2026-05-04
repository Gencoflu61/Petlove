import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { getUserFavorites } from '../services/firestore';
import { getNotices } from '../services/api';
import NoticesItem from '../components/notices/NoticesItem';
import Loader from '../components/common/Loader';
import styles from './ProfilePage.module.css';

export default function ProfilePage() {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('favorites');
  const [favoritesList, setFavoritesList] = useState([]);
  const [loading, setLoading] = useState(false);

  // Favori ilanları getir
  useEffect(() => {
    if (activeTab === 'favorites' && currentUser) {
      loadFavorites();
    }
  }, [activeTab, currentUser]);

  const loadFavorites = async () => {
  setLoading(true);
  
  try {
    // 1. Kullanıcının favori ID'lerini al
    const result = await getUserFavorites();
    console.log('Database\'deki favori ID\'leri:', result.favorites);
    
    if (result.success && result.favorites.length > 0) {
      // 2. Tüm ilanları API'den çek
      const response = await getNotices({ page: 1, limit: 100 });
      console.log('API\'den gelen ilanlar:', response.results);
      
      // 3. API'deki ilanların ID'lerini göster
      const apiIds = response.results.map(n => n._id || n.id);
      console.log('API\'deki ID\'ler:', apiIds);
      
      // 4. Favori ID'leri ile API ID'lerini karşılaştır (string olarak)
      const matchedNotices = [];
      
      result.favorites.forEach(favId => {
        // API'de _id veya id alanında ara
        const foundNotice = response.results.find(notice => {
          const apiId = notice._id || notice.id;
          return String(apiId) === String(favId);
        });
        
        if (foundNotice) {
          matchedNotices.push(foundNotice);
          console.log(`✅ Eşleşti: ${favId} -> ${foundNotice.title}`);
        } else {
          console.log(`❌ Eşleşmedi: ${favId} - Bu ID API'de yok`);
        }
      });
      
      console.log('Eşleşen favori sayısı:', matchedNotices.length);
      setFavoritesList(matchedNotices);
    } else {
      setFavoritesList([]);
    }
  } catch (error) {
    console.error('Favoriler yüklenirken hata:', error);
    setFavoritesList([]);
  }
  
  setLoading(false);
};

  const handleFavoriteToggle = async () => {
    // Favori çıkarınca listeyi yenile
    await loadFavorites();
  };

  if (!currentUser) {
    return <div className={styles.profilePage}>Please login to view profile</div>;
  }

  return (
    <div className={styles.profilePage}>
      <div className="container">
        <h1>My Profile</h1>
        
        {/* Kullanıcı Bilgileri */}
        <div className={styles.userInfo}>
          <img 
            src={currentUser.photoURL || '/default-avatar.png'} 
            alt="Avatar" 
            className={styles.avatar}
          />
          <div>
            <p><strong>Name:</strong> {currentUser.displayName || 'User'}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
          </div>
        </div>
        
        {/* Tab Menü */}
        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === 'favorites' ? styles.active : ''}`}
            onClick={() => setActiveTab('favorites')}
          >
            ❤️ My Favorites ({favoritesList.length})
          </button>
          <button 
            className={`${styles.tab} ${activeTab === 'viewed' ? styles.active : ''}`}
            onClick={() => setActiveTab('viewed')}
          >
            👁️ Viewed
          </button>
        </div>

        {/* İçerik */}
        <div className={styles.tabContent}>
          {loading ? (
            <Loader />
          ) : (
            <>
              {favoritesList.length === 0 ? (
                <div className={styles.noResults}>
                  <p>❤️ No favorites yet.</p>
                  <p>Go to <a href="/notices">Notices</a> page and click the heart button to add favorites!</p>
                </div>
              ) : (
                <div className={styles.noticesGrid}>
                  {favoritesList.map(notice => (
                    <NoticesItem
                      key={notice.id}
                      notice={notice}
                      onFavoriteToggle={handleFavoriteToggle}
                      isFavorite={true}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}