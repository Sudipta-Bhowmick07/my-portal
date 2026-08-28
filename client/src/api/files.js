import api from './axios'

export const listFiles = (params) => api.get('/files', { params })
export const uploadFile = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/files/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
export const deleteFile = (id) => api.delete(`/files/${id}`)
