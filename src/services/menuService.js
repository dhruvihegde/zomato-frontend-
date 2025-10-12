
import API from './api';

const menuService = {
  getAllDishes: async () => {
    try {
      const response = await API.get('/menu');
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch menu';
    }
  },

  getDishesByCategory: async (category) => {
    try {
      const response = await API.get(`/menu/category/${category}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch dishes';
    }
  },

  getDishById: async (id) => {
    try {
      const response = await API.get(`/menu/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch dish';
    }
  }
};

export default menuService;