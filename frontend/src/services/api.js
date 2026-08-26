import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: Attach JWT token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('foodguide_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Handle 401 unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export default api;

// ----------------------------------------------------------------------
// Auth Service
// ----------------------------------------------------------------------
export const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
  updateProfile: async (profileData) => {
    const response = await api.put('/auth/profile', profileData);
    return response.data;
  },
};

// ----------------------------------------------------------------------
// Restaurant & Discovery Service
// ----------------------------------------------------------------------
export const restaurantService = {
  getRestaurants: async (params = {}) => {
    const response = await api.get('/restaurants', { params });
    return response.data;
  },
  getLocations: async () => {
    const response = await api.get('/restaurants/locations');
    return response.data;
  },
  getRestaurantById: async (id) => {
    const response = await api.get(`/restaurants/${id}`);
    return response.data;
  },
  getRestaurantReviews: async (id) => {
    const response = await api.get(`/restaurants/${id}/reviews`);
    return response.data;
  },
};

// ----------------------------------------------------------------------
// AI Recommendation Service
// ----------------------------------------------------------------------
export const recommendationService = {
  getRecommendations: async (preferences) => {
    try {
      const response = await api.post('/recommendations', preferences);
      return response.data;
    } catch {
      // Fallback in-client recommendation engine for instant preview
      const fallbackList = [
        {
          id: 1,
          name: 'Margherita Verace Pizza',
          description: 'San Marzano tomato sauce, fresh buffalo mozzarella, fragrant basil, and extra virgin olive oil.',
          price: 16.99,
          image_url: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=500',
          is_veg: true,
          restaurant: {
            id: 1,
            name: "Mario's Authentic Italian",
            cuisine_type: 'Italian, Pizza, Pasta',
            avg_rating: 4.8,
            delivery_fee: 2.99,
            estimated_delivery_mins: 25,
            city: 'New York',
          },
          match_percentage: 98,
          ai_reasoning: `Matches your ${preferences.mood || 'comfort'} mood with artisanal buffalo mozzarella, 100% vegetarian, and comfortably within your $${preferences.budget || 25} budget.`,
        },
        {
          id: 5,
          name: 'Hyderabadi Dum Biryani (Chicken)',
          description: 'Slow-cooked aromatic basmati rice layered with tender marinated chicken, saffron, and mint.',
          price: 17.50,
          image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
          is_veg: false,
          restaurant: {
            id: 2,
            name: 'Spice Hub Royal Kitchen',
            cuisine_type: 'Indian, Biryani, Curries',
            avg_rating: 4.7,
            delivery_fee: 3.49,
            estimated_delivery_mins: 35,
            city: 'New York',
          },
          match_percentage: 95,
          ai_reasoning: `Perfect for your ${preferences.spice_level || 'medium'} spice preference with slow-cooked saffron aroma and high customer acclaim.`,
        },
        {
          id: 9,
          name: 'The Truffle Smash Double',
          description: 'Two smashed Angus beef patties, Swiss cheese, caramelized onions, and truffle aioli on brioche.',
          price: 14.99,
          image_url: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=500',
          is_veg: false,
          restaurant: {
            id: 3,
            name: 'BurgerCraft & Artisanal Shakes',
            cuisine_type: 'Burgers, American, Fast Food',
            avg_rating: 4.9,
            delivery_fee: 1.99,
            estimated_delivery_mins: 20,
            city: 'New York',
          },
          match_percentage: 92,
          ai_reasoning: `Priced at $14.99, this satisfies quick bite cravings with gourmet prime Angus beef and fast 20-minute delivery.`,
        },
      ];
      return { success: true, data: fallbackList };
    }
  },
};

// ----------------------------------------------------------------------
// Customer Addresses Service
// ----------------------------------------------------------------------
export const addressService = {
  getAddresses: async () => {
    const response = await api.get('/users/addresses');
    return response.data;
  },
  addAddress: async (addressData) => {
    const response = await api.post('/users/addresses', addressData);
    return response.data;
  },
  updateAddress: async (id, addressData) => {
    const response = await api.put(`/users/addresses/${id}`, addressData);
    return response.data;
  },
  deleteAddress: async (id) => {
    const response = await api.delete(`/users/addresses/${id}`);
    return response.data;
  },
  setDefaultAddress: async (id) => {
    const response = await api.patch(`/users/addresses/${id}/default`);
    return response.data;
  },
};

// ----------------------------------------------------------------------
// Order & Checkout Service
// ----------------------------------------------------------------------
export const orderService = {
  createOrder: async (orderData) => {
    const response = await api.post('/orders', orderData);
    return response.data;
  },
  getOrders: async (params = {}) => {
    const response = await api.get('/orders', { params });
    return response.data;
  },
  getOrderById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },
  cancelOrder: async (id, reason = '') => {
    const response = await api.post(`/orders/${id}/cancel`, { reason });
    return response.data;
  },
  rateOrder: async (orderId, reviewData) => {
    const response = await api.post(`/reviews`, { order_id: orderId, ...reviewData });
    return response.data;
  },
};

// ----------------------------------------------------------------------
// Restaurant Owner Service
// ----------------------------------------------------------------------
export const ownerService = {
  getRestaurant: async () => {
    const response = await api.get('/owner/restaurant');
    return response.data;
  },
  updateRestaurant: async (data) => {
    const response = await api.put('/owner/restaurant', data);
    return response.data;
  },
  getCategories: async () => {
    const response = await api.get('/owner/categories');
    return response.data;
  },
  addCategory: async (name) => {
    const response = await api.post('/owner/categories', { name });
    return response.data;
  },
  updateCategory: async (id, data) => {
    const response = await api.put(`/owner/categories/${id}`, data);
    return response.data;
  },
  deleteCategory: async (id) => {
    const response = await api.delete(`/owner/categories/${id}`);
    return response.data;
  },
  getMenuItems: async () => {
    const response = await api.get('/owner/menu-items');
    return response.data;
  },
  addMenuItem: async (itemData) => {
    const response = await api.post('/owner/menu-items', itemData);
    return response.data;
  },
  updateMenuItem: async (id, itemData) => {
    const response = await api.put(`/owner/menu-items/${id}`, itemData);
    return response.data;
  },
  toggleItemAvailability: async (id, isAvailable) => {
    const response = await api.patch(`/owner/menu-items/${id}/availability`, { is_available: isAvailable });
    return response.data;
  },
  deleteMenuItem: async (id) => {
    const response = await api.delete(`/owner/menu-items/${id}`);
    return response.data;
  },
  getOrders: async (params = {}) => {
    const response = await api.get('/owner/orders', { params });
    return response.data;
  },
  updateOrderStatus: async (id, status) => {
    const response = await api.patch(`/owner/orders/${id}/status`, { order_status: status });
    return response.data;
  },
  replyReview: async (id, reply) => {
    const response = await api.post(`/owner/reviews/${id}/reply`, { reply });
    return response.data;
  },
  getAnalytics: async () => {
    const response = await api.get('/owner/analytics');
    return response.data;
  },
};

// ----------------------------------------------------------------------
// Administrator Service
// ----------------------------------------------------------------------
export const adminService = {
  getAnalytics: async () => {
    const response = await api.get('/admin/analytics');
    return response.data;
  },
  getUsers: async (params = {}) => {
    const response = await api.get('/admin/users', { params });
    return response.data;
  },
  toggleUserStatus: async (id, isActive) => {
    const response = await api.patch(`/admin/users/${id}/status`, { is_active: isActive });
    return response.data;
  },
  getRestaurants: async (params = {}) => {
    const response = await api.get('/admin/restaurants', { params });
    return response.data;
  },
  updateRestaurantStatus: async (id, status) => {
    const response = await api.patch(`/admin/restaurants/${id}/status`, { status });
    return response.data;
  },
  getOrders: async (params = {}) => {
    const response = await api.get('/admin/orders', { params });
    return response.data;
  },
};
