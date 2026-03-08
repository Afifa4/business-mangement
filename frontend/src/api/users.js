/** User profile API - get and update current user profile */
import api from './axios.js';

export const getProfile = () => api.get('/users/profile');
export const updateProfile = (data) => api.put('/users/profile', data);
