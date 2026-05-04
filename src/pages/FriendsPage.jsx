import { useState, useEffect } from 'react';
import Title from '../components/common/Title';
import FriendsItem from '../components/friends/FriendsItem';
import Loader from '../components/common/Loader';
import { getFriends } from '../services/api';
import styles from './FriendsPage.module.css';

export default function FriendsPage() {
  const [friends, setFriends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadFriends();
  }, []);

  const loadFriends = async () => {
    setLoading(true);
    setError(null);
    
    const result = await getFriends();
    if (result.success) {
      setFriends(result.friends);
    } else {
      setError('Failed to load friends');
    }
    
    setLoading(false);
  };

  return (
    <div className={styles.friendsPage}>
      <div className="container">
        <Title>Our Friends</Title>
        
        {loading ? (
          <Loader />
        ) : error ? (
          <div className={styles.error}>{error}</div>
        ) : (
          <div className={styles.friendsGrid}>
            {friends.map(friend => (
              <FriendsItem key={friend.id} friend={friend} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}