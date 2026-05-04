// src/services/firestore.js
import { db } from './firebase';
import { 
  doc, 
  setDoc, 
  deleteDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  collection 
} from 'firebase/firestore';
import { auth } from './firebase';

// Kullanıcının favorilerini getir
export async function getUserFavorites() {
  const user = auth.currentUser;
  if (!user) return { success: false, error: 'Kullanıcı giriş yapmamış' };
  
  try {
    const favoritesRef = collection(db, 'favorites');
    const q = query(favoritesRef, where('userId', '==', user.uid));
    const querySnapshot = await getDocs(q);
    
    const favorites = [];
    querySnapshot.forEach((doc) => {
      favorites.push(doc.data().noticeId);
    });
    
    return { success: true, favorites };
  } catch (error) {
    console.error('Favoriler getirilirken hata:', error);
    return { success: false, error: error.message };
  }
}

// İlana favori ekle
export async function addFavorite(noticeId) {
  const user = auth.currentUser;
  if (!user) return { success: false, error: 'Kullanıcı giriş yapmamış' };
  
  try {
    const favoriteId = `${user.uid}_${noticeId}`;
    await setDoc(doc(db, 'favorites', favoriteId), {
      userId: user.uid,
      noticeId: noticeId,
      addedAt: new Date().toISOString()
    });
    return { success: true };
  } catch (error) {
    console.error('Favori eklenirken hata:', error);
    return { success: false, error: error.message };
  }
}

// İlandan favori çıkar
export async function removeFavorite(noticeId) {
  const user = auth.currentUser;
  if (!user) return { success: false, error: 'Kullanıcı giriş yapmamış' };
  
  try {
    const favoriteId = `${user.uid}_${noticeId}`;
    await deleteDoc(doc(db, 'favorites', favoriteId));
    return { success: true };
  } catch (error) {
    console.error('Favori çıkarılırken hata:', error);
    return { success: false, error: error.message };
  }
}

// Belirli bir ilan favoride mi kontrol et
export async function isFavorite(noticeId) {
  const user = auth.currentUser;
  if (!user) return false;
  
  try {
    const favoriteId = `${user.uid}_${noticeId}`;
    const favoriteDoc = await getDoc(doc(db, 'favorites', favoriteId));
    return favoriteDoc.exists();
  } catch (error) {
    console.error('Favori kontrol hatası:', error);
    return false;
  }
}