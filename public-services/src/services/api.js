import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    console.log(`API: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Erro na API:', error.response?.data || error.message);
    
    if (error.code === 'ERR_NETWORK') {
      console.error('Erro de conexão - Verifique se o backend está rodando');
    }
    
    return Promise.reject(error);
  }
);

export const userAPI = {
  
  create: async (userData) => {
    const response = await api.post('/users', userData);
    return response.data;
  },

  
  list: async (params = {}) => {
    const response = await api.get('/users', { params });
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/users/stats');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  health: async () => {
    const response = await api.get('/health');
    return response.data;
  }
};

export default api;