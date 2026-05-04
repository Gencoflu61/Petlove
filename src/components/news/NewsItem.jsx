import styles from './NewsItem.module.css';

export default function NewsItem({ news }) {
  // Tarihi formatla
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR');
  };
    
  return (
    <article className={styles.news_item}>
      <img src={news.imgUrl} alt={news.title} className={styles.news_image} />
      <div className={styles.news_content}>
        <h3 className={styles.news_title}>{news.title}</h3>
        <p className={styles.news_description}>{news.description}</p>
        <div className={styles.news_footer}>
          <span className={styles.news_date}>{formatDate(news.date)}</span>
          <a 
            href={news.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className={styles.read_more}
          >
            Read more →
          </a>
        </div>
      </div>
    </article>
  );
}