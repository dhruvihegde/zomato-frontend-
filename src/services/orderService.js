import API from './api';

const orderService = {
  // Create new order
  createOrder: async (orderData) => {
    try {
      console.log('📤 Sending order data:', orderData);
      
      const response = await API.post('/orders', orderData);
      
      console.log('✅ Order response:', response.data);
      return response.data;
      
    } catch (error) {
      console.error('❌ Order creation error:', error.response?.data || error);
      throw error.response?.data?.message || 'Failed to create order';
    }
  },

  // Get user orders
  getUserOrders: async () => {
    try {
      console.log('📥 Fetching user orders...');
      
      const response = await API.get('/orders');
      
      console.log('✅ Orders fetched:', response.data);
      return response.data.orders || response.data;
      
    } catch (error) {
      console.error('❌ Fetch orders error:', error.response?.data || error);
      throw error.response?.data?.message || 'Failed to fetch orders';
    }
  },

  // Get order by ID
  getOrderById: async (id) => {
    try {
      const response = await API.get(`/orders/${id}`);
      return response.data.order || response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch order';
    }
  }
};

export default orderService;