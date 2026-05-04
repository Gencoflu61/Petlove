import { useState, useEffect } from 'react';
import { getNews } from '../services/api';
import Title from '../components/common/Title';
import SearchField from '../components/common/SearchField';
import Pagination from '../components/common/Pagination';
import Loader from '../components/common/Loader';
import NewsItem from '../components/news/NewsItem';
import styles from './NewsPage.module.css';

export default function NewsPage() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [keyword, setKeyword] = useState('');
  const [error, setError] = useState(null);

  const itemsPerPage = 6;

  // Haberleri çek
  const fetchNews = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getNews({
        page: currentPage,
        limit: itemsPerPage,
        keyword: keyword
      });
      
      setNewsList(data.results);
      setTotalPages(data.totalPages);
    } catch (err) {
      console.error('Haberler yüklenirken hata:', err);
      setError('Haberler yüklenirken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  };

  // Sayfa, keyword veya currentPage değiştiğinde verileri yeniden çek
  useEffect(() => {
    fetchNews();
  }, [currentPage, keyword]);

  // Arama yap
  const handleSearch = (newKeyword) => {
    setKeyword(newKeyword);
    setCurrentPage(1); // Arama yapınca ilk sayfaya dön
  };

  // Sayfa değiştir
  const handlePageChange = (page) => {
    setCurrentPage(page);
    // Sayfa değişince sayfanın başına git
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={styles.news_page}>
      <div className={styles.container}>
        <Title>News</Title>
        
        <div className={styles.news_controls}>
          <SearchField 
            onSearch={handleSearch} 
            placeholder="Search news..."
            initialValue={keyword}
          />
        </div>

        {error && (
          <div className={styles.error_message}>
            {error}
            <button onClick={fetchNews}>Try Again</button>
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          <>
            {newsList.length === 0 ? (
              <div className={styles.no_results}>
                <p>No news found.</p>
              </div>
            ) : (
              <div className={styles.news_grid}>
                {newsList.map(news => (
                  <NewsItem key={news.id} news={news} />
                ))}
              </div>
            )}
            
            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>
    </div>
  );
}