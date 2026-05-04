import styles from './FriendsItem.module.css';

export default function FriendsItem({ friend }) {
  const handleAddressClick = () => {
    // Google Maps'e yönlendir
    const encodedAddress = encodeURIComponent(friend.address);
    window.open(`https://www.google.com/maps/search/${encodedAddress}`, '_blank');
  };

  return (
    <div className={styles.friendCard}>
      <img src={friend.logo} alt={friend.name} className={styles.friendLogo} />
      
      <div className={styles.friendContent}>
        <h3 className={styles.friendName}>{friend.name}</h3>
        
        <div className={styles.friendDetails}>
          <p>
            <strong>📍 Address:</strong>
            <button onClick={handleAddressClick} className={styles.addressLink}>
              {friend.address}
            </button>
          </p>
          <p>
            <strong>📧 Email:</strong>
            <a href={`mailto:${friend.email}`} className={styles.link}>
              {friend.email}
            </a>
          </p>
          <p>
            <strong>📞 Phone:</strong>
            <a href={`tel:${friend.phone}`} className={styles.link}>
              {friend.phone}
            </a>
          </p>
          <p>
            <strong>🕒 Hours:</strong> {friend.workHours}
          </p>
        </div>
      </div>
    </div>
  );
}