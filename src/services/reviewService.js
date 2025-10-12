import API from './api';

const reviewService = {
  createReview: async (reviewData) => {
    try {
      const response = await API.post('/reviews', reviewData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to submit review';
    }
  },

  getAllReviews: async () => {
    try {
      const response = await API.get('/reviews');
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch reviews';
    }
  },

  getReviewsByRestaurant: async (restaurant) => {
    try {
      const response = await API.get(`/reviews/restaurant/${restaurant}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch reviews';
    }
  }
};

export default reviewService;