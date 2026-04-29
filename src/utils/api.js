import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Services API
export const getServices = async () => {
  try {
    const response = await api.get('/services');
    return response.data;
  } catch (error) {
    console.error('Error fetching services:', error);
    throw error;
  }
};

// Pricing API
export const getPricing = async () => {
  try {
    const response = await api.get('/pricing');
    return response.data;
  } catch (error) {
    console.error('Error fetching pricing:', error);
    throw error;
  }
};

export const getPricingByCategory = async (category) => {
  try {
    const response = await api.get(`/pricing/category/${category}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching pricing:', error);
    throw error;
  }
};

// Portfolio API
export const getPortfolio = async () => {
  try {
    const response = await api.get('/portfolio');
    return response.data;
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    throw error;
  }
};

export const getPortfolioItem = async (id) => {
  try {
    const response = await api.get(`/portfolio/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching portfolio item:', error);
    throw error;
  }
};

// Contact API
export const submitContact = async (data) => {
  try {
    const response = await api.post('/contact', data);
    return response.data;
  } catch (error) {
    console.error('Error submitting contact:', error);
    throw error;
  }
};

// Health Check
export const healthCheck = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Server connection failed:', error);
    throw error;
  }
};

export default api;
