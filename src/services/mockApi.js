const mockListings = [
  {
    id: 'l1',
    ownerId: 'u1',
    title: 'Calculus Early Transcendentals 8th Ed',
    description: 'Barely used, no highlighting. Essential for Math 101.',
    price: 45.00,
    category: 'Textbooks',
    condition: 'Like New',
    images: ['https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400'],
    campusLocation: 'ASTU Main Library',
    status: 'active',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    sellerName: 'Alice S.',
    sellerPhone: '+251 911 234 567',
    sellerTelegram: '@alice_s'
  },
  {
    id: 'l2',
    ownerId: 'u2',
    title: 'MacBook Air M1 2020',
    description: 'Selling because I upgraded to M3. Works perfectly, battery health 89%. Comes with charger.',
    price: 650.00,
    category: 'Electronics',
    condition: 'Good',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400'],
    campusLocation: 'Engineering Block',
    status: 'active',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    sellerName: 'Bob J.',
    sellerPhone: '+251 922 345 678',
    sellerTelegram: '@bob_j'
  },
  {
    id: 'l3',
    ownerId: 'u123',
    title: 'Ergonomic Desk Chair',
    description: 'Great chair for late night studying. Moving out and cannot take it with me.',
    price: 25.00,
    category: 'Furniture',
    condition: 'Fair',
    images: ['https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=400'],
    campusLocation: 'North Dorms',
    status: 'active',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    sellerName: 'Current User',
    sellerPhone: '+251 933 456 789',
    sellerTelegram: '@currentuser'
  },
  {
    id: 'l4',
    ownerId: 'u3',
    title: 'Campus Commuter Bike',
    description: 'Single speed, perfect for getting around campus flat areas.',
    price: 80.00,
    category: 'Other',
    condition: 'Good',
    images: ['https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=400'],
    campusLocation: 'South Gates',
    status: 'active',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    sellerName: 'Charlie D.',
    sellerPhone: '+251 944 567 890',
    sellerTelegram: '@charlieboy'
  }
];

export const getListings = async (filters = {}) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let results = [...mockListings];
      
      if (filters.search) {
        const q = filters.search.toLowerCase();
        results = results.filter(l => 
          l.title.toLowerCase().includes(q) || 
          l.description.toLowerCase().includes(q)
        );
      }
      
      if (filters.category && filters.category !== 'All') {
        results = results.filter(l => l.category === filters.category);
      }
      
      resolve(results);
    }, 500);
  });
};

export const getListingById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const listing = mockListings.find(l => l.id === id);
      if (listing) resolve(listing);
      else reject(new Error('Listing not found'));
    }, 400);
  });
};

export const createListing = async (listingData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newListing = {
        ...listingData,
        id: 'l' + Date.now(),
        status: 'active',
        createdAt: new Date().toISOString()
      };
      mockListings.unshift(newListing);
      resolve(newListing);
    }, 800);
  });
};

export const getMyListings = async (userId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockListings.filter(l => l.ownerId === userId));
    }, 500);
  });
};

export const deleteListing = async (listingId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = mockListings.findIndex(l => l.id === listingId);
      if (index !== -1) {
        mockListings[index].status = 'removed';
      }
      resolve({ success: true });
    }, 600);
  });
};
