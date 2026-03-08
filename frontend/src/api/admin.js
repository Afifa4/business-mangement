/** Admin API - dashboard stats, users list, and admin project actions */
import api from './axios.js';

export const getDashboard = () => api.get('/admin/dashboard');
export const getUsers = () => api.get('/admin/users');
export const getAdminProjects = (params) => api.get('/admin/projects', { params });
export const updateAdminProject = (id, data) => api.put(`/admin/projects/${id}`, data);
export const deleteAdminProject = (id) => api.delete(`/admin/projects/${id}`);
