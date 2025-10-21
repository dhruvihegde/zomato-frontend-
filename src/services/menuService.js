import axios from 'axios';

const API_URL = 'http://localhost:5001/api/menu';

const getAllDishes = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export default { getAllDishes };
