import axios from 'axios';

const API_BASE = 'https://petlove.b.goit.study/api';

// News servisi
export async function getNews({ page = 1, limit = 6, keyword = '' }) {
  const params = { page, limit };
  if (keyword && keyword.trim()) {
    params.keyword = keyword.trim();
  }
  
  const response = await axios.get(`${API_BASE}/news`, { params });
  return {
    results: response.data.results,
    totalPages: response.data.totalPages,
    currentPage: response.data.page,
    totalResults: response.data.totalResults
  };
}

// NOTICES: Filtre seçeneklerini getir (MANUEL - Backend çalışana kadar)
export async function getFilterOptions() {
  // Backend çalışmadığı için manuel seçenekler döndür
  console.log('Using manual filter options (backend 404)');
  
  return {
    success: true,
    categories: [
      { value: 'sell', label: 'Sell' },
      { value: 'lost-found', label: 'Lost & Found' },
      { value: 'in-good-hands', label: 'In Good Hands' }
    ],
    sexes: [
      { value: 'male', label: 'Male' },
      { value: 'female', label: 'Female' }
    ],
    species: [
      { value: 'dog', label: 'Dog' },
      { value: 'cat', label: 'Cat' },
      { value: 'bird', label: 'Bird' },
      { value: 'rabbit', label: 'Rabbit' },
      { value: 'hamster', label: 'Hamster' },
      { value: 'fish', label: 'Fish' }
    ],
    cities: [
      { value: 'Istanbul', label: 'Istanbul' },
      { value: 'Ankara', label: 'Ankara' },
      { value: 'Izmir', label: 'Izmir' },
      { value: 'Bursa', label: 'Bursa' },
      { value: 'Antalya', label: 'Antalya' }
    ]
  };
}

// NOTICES: İlanları getir (MOCK DATA ile)
export async function getNotices({ 
  page = 1, 
  limit = 8, 
  category = '', 
  sex = '', 
  species = '', 
  city = '', 
  sortBy = 'popular', 
  order = 'desc' 
}) {
  const params = new URLSearchParams();
  params.append('page', page);
  params.append('limit', limit);
  
  if (category && category !== '') params.append('category', category);
  if (sex && sex !== '') params.append('sex', sex);
  if (species && species !== '') params.append('species', species);
  if (city && city !== '') params.append('city', city);
  if (sortBy && sortBy !== '') params.append('sortBy', sortBy);
  if (order && order !== '') params.append('order', order);
  
  console.log('Fetching notices with params:', params.toString());
  
  try {
    const response = await axios.get(`${API_BASE}/notices?${params}`);
    return {
      results: response.data.results,
      totalPages: response.data.totalPages,
      currentPage: response.data.page,
      totalResults: response.data.totalResults
    };
  } catch (error) {
    console.error('Notices API error, using mock data:', error);
    
    // MOCK DATA - Backend çalışana kadar
    const mockNotices = [
      {
        id: '1',
        title: 'Golden Retriever',
        name: 'Max',
        birthday: '2021-05-15',
        sex: 'male',
        species: 'dog',
        category: 'sell',
        city: 'Istanbul',
        comment: 'Very friendly and energetic Golden Retriever looking for a loving home.',
        imgUrl: 'https://images.unsplash.com/photo-1552053831-7155a1b0dab3?w=400'
      },
      {
        id: '2',
        title: 'Scottish Cat',
        name: 'Luna',
        birthday: '2022-03-10',
        sex: 'female',
        species: 'cat',
        category: 'sell',
        city: 'Ankara',
        comment: 'Sweet and calm Scottish Fold cat, loves to cuddle.',
        imgUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400'
      },
      {
        id: '3',
        title: 'Lost Parrot',
        name: 'Rio',
        birthday: '2020-07-20',
        sex: 'male',
        species: 'bird',
        category: 'lost-found',
        city: 'Izmir',
        comment: 'Lost African Grey Parrot, very talkative.',
        imgUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=400'
      },
      {
        id: '4',
        title: 'Bunny Rabbit',
        name: 'Snowball',
        birthday: '2023-01-05',
        sex: 'female',
        species: 'rabbit',
        category: 'in-good-hands',
        city: 'Bursa',
        comment: 'White fluffy rabbit, needs a caring home.',
        imgUrl: 'https://images.unsplash.com/photo-1535241749838-299277b6305f?w=400'
      }
    ];
    
    return {
      results: mockNotices,
      totalPages: 1,
      currentPage: 1,
      totalResults: mockNotices.length
    };
  }
}
// Friends servisi (api.js'ye ekle)
export async function getFriends() {
  try {
    const response = await axios.get(`${API_BASE}/friends`);
    console.log('Friends data:', response.data);
    return {
      success: true,
      friends: response.data.results || response.data
    };
  } catch (error) {
    console.error('Friends API error:', error);
    // Mock data - Backend çalışana kadar
    return {
      success: true,
      friends: [
        {
          id: 1,
          name: "Pet Adoption Center",
          logo: "https://via.placeholder.com/100",
          address: "İstanbul, Turkey",
          email: "contact@petadoption.com",
          phone: "+90 555 123 4567",
          workHours: "Mon-Fri: 09:00-18:00"
        },
        {
          id: 2,
          name: "Animal Rescue Society",
          logo: "https://via.placeholder.com/100",
          address: "Ankara, Turkey",
          email: "info@animalrescue.org",
          phone: "+90 555 234 5678",
          workHours: "Mon-Sat: 10:00-17:00"
        },
        {
          id: 3,
          name: "Vet Clinic & Care",
          logo: "https://via.placeholder.com/100",
          address: "İzmir, Turkey",
          email: "clinic@vetcare.com",
          phone: "+90 555 345 6789",
          workHours: "7/24 Emergency"
        }
      ]
    };
  }
}
 
