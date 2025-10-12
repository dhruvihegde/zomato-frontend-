import API from './api';

const authService = {
  register: async (name, email, password) => {
    try {
      const response = await API.post('/auth/register', {
        name,
        email,
        password
      });
      
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Registration failed';
    }
  },

  login: async (email, password) => {
    try {
      const response = await API.post('/auth/login', {
        email,
        password
      });
      
      if (response.data.token) {
        localStorage.setItem
        ('token', response.data.token);
localStorage.setItem('user', JSON.stringify(response.data.user));
}
  return response.data;
} catch (error) {
  throw error.response?.data?.message || 'Login failed';
}
},
logout: () => {
localStorage.removeItem('token');
localStorage.removeItem('user');
},
getCurrentUser: async () => {
try {
const response = await API.get('/auth/me');
return response.data;
} catch (error) {
throw error.response?.data?.message || 'Failed to get user';
}
},
isAuthenticated: () => {
return !!localStorage.getItem('token');
},
getStoredUser: () => {
const user = localStorage.getItem('user');
return user ? JSON.parse(user) : null;
}
};
export default authService;