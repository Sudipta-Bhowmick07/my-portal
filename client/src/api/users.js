import api from './axios'

export const getProfile = () => api.get('/users/profile')
export const updateProfile = (data) => api.put('/users/profile', data)
export const listUsers = (params) => api.get('/users', { params })
export const changeUserRole = (id, role) => api.patch(`/users/${id}/role`, { role })
export const setUserActive = (id, isActive) => api.patch(`/users/${id}/status`, { isActive })
