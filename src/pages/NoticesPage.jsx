import { useState, useEffect } from 'react';
import Title from '../components/common/Title';
import NoticesFilters from '../components/notices/NoticesFilters';
import NoticesItem from '../components/notices/NoticesItem';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import { getNotices } from '../services/api';
import { getUserFavorites, addFavorite, removeFavorite } from '../services/firestore';
import { useAuth } from '../contexts/AuthContext';
import styles from './NoticesPage.module.css';

export default function NoticesPage() {
  const { currentUser } = useAuth();
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    sex: '',
    species: '',
    city: '',
    sortBy: 'popular'
  });

  const itemsPerPage = 8;

  // Kullanıcının favorilerini yükle
  useEffect(() => {
    if (currentUser) {
      loadFavorites();
    }
  }, [currentUser]);

  const loadFavorites = async () => {
    const result = await getUserFavorites();
    if (result.success) {
      setFavorites(result.favorites);
    }
  };

  // İlanları getir
  const fetchNotices = async () => {
    setLoading(true);
    try {
      const data = await getNotices({
        page: currentPage,
        limit: itemsPerPage,
        ...filters
      });
      setNotices(data.results);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('İlanlar yüklenirken hata:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, [currentPage, filters]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setFilters({
      category: '',
      sex: '',
      species: '',
      city: '',
      sortBy: 'popular'
    });
    setCurrentPage(1);
  };

  // Favori ekle/çıkar
const handleFavoriteToggle = async (noticeId) => {
  console.log('Favori eklenen/çıkarılan ID:', noticeId);
  console.log('Current user:', currentUser);
  
  if (!currentUser) {
    alert('Please login to add favorites');
    return;
  }

  const isAlreadyFavorite = favorites.includes(noticeId);
  console.log('Zaten favoride mi?', isAlreadyFavorite);
  
  if (isAlreadyFavorite) {
    const result = await removeFavorite(noticeId);
    if (result.success) {
      setFavorites(favorites.filter(id => id !== noticeId));
      console.log('Favoriden çıkarıldı');
    } else {
      alert('Failed to remove from favorites: ' + result.error);
    }
  } else {
    const result = await addFavorite(noticeId);
    if (result.success) {
      setFavorites([...favorites, noticeId]);
      console.log('Favoriye eklendi');
    } else {
      alert('Failed to add to favorites: ' + result.error);
    }
  }
};

  return (
    <div className={styles.noticesPage}>
      <div className="container">
        <Title>Notices</Title>
        
        <NoticesFilters
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />
        
        {loading ? (
          <Loader />
        ) : (
          <>
            {notices.length === 0 ? (
              <div className={styles.noResults}>
                <p>No notices found.</p>
              </div>
            ) : (
              <div className={styles.noticesGrid}>
                {notices.map(notice => (
                    <NoticesItem
                      key={notice.id}
                      notice={notice}
                      onFavoriteToggle={handleFavoriteToggle}  // Tüm objeyi gönderiyoruz
                      isFavorite={favorites.includes(notice.id)}
                          />
          ))}
              </div>
            )}
            
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
    </div>
  );
}