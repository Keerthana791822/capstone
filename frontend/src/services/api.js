import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

export const productAPI = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (data, farmerId) => api.post(`/products?farmerId=${farmerId}`, data),
  getFarmerProducts: (farmerId) => api.get(`/products/farmer/${farmerId}`),
  getByGrade: (grade) => api.get(`/products/grade/${grade}`),
  getByCategory: (category) => api.get(`/products/category/${category}`),
  gradeProduct: (imageUrl) => api.post(`/products/grade?imageUrl=${imageUrl}`),
  predictPrice: (category, location) => api.post(`/products/predict-price?category=${category}&location=${location}`),
};

export const auctionAPI = {
  create: (data) => api.post('/auctions', data),
  getLive: () => api.get('/auctions/live'),
  getScheduled: () => api.get('/auctions/scheduled'),
  getById: (id) => api.get(`/auctions/${id}`),
  placeBid: (auctionId, bidderId, amount) => api.post(`/auctions/${auctionId}/bid?bidderId=${bidderId}&amount=${amount}`),
  getBids: (auctionId) => api.get(`/auctions/${auctionId}/bids`),
};

export const orderAPI = {
  create: (data) => api.post('/orders', data),
  getBuyerOrders: (buyerId) => api.get(`/orders/buyer/${buyerId}`),
  getFarmerOrders: (farmerId) => api.get(`/orders/farmer/${farmerId}`),
  getLogisticsOrders: (logisticsId) => api.get(`/orders/logistics/${logisticsId}`),
  getAll: () => api.get('/orders'),
  updatePayment: (orderId, status) => api.put(`/orders/${orderId}/payment?status=${status}`),
  updateDelivery: (orderId, status) => api.put(`/orders/${orderId}/delivery?status=${status}`),
  assignLogistics: (orderId, logisticsId) => api.put(`/orders/${orderId}/assign-logistics?logisticsId=${logisticsId}`),
};

export const notificationAPI = {
  getUserNotifications: (userId) => api.get(`/notifications/user/${userId}`),
  getUnread: (userId) => api.get(`/notifications/user/${userId}/unread`),
  markAsRead: (notificationId) => api.put(`/notifications/${notificationId}/read`),
};

export const ratingAPI = {
  create: (data) => api.post('/ratings', data),
  getFarmerRatings: (farmerId) => api.get(`/ratings/farmer/${farmerId}`),
};

export const userAPI = {
  getById: (id) => api.get(`/users/${id}`),
  getAll: () => api.get('/users'),
  getByRole: (role) => api.get(`/users/role/${role}`),
  update: (id, data) => api.put(`/users/${id}`, data),
};

export const chatAPI = {
  sendMessage: (data) => api.post('/chats', data),
  getChatsBetweenUsers: (user1Id, user2Id) => api.get(`/chats/between/${user1Id}/${user2Id}`),
  getProductChats: (productId) => api.get(`/chats/product/${productId}`),
  markAsRead: (chatId) => api.put(`/chats/${chatId}/read`),
  getUnread: (userId) => api.get(`/chats/unread/${userId}`),
};

export const uploadAPI = {
  uploadImage: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/upload/image', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
};

export default api;
