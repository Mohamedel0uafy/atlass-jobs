import api from './axios'

export const jobsAPI = {
  getAll: (params) => api.get('/jobs', { params }),
  
  getById: (id) => api.get(`/jobs/${id}`),
  
  apply: (jobId, data) => api.post(`/candidate/apply/${jobId}`, data),
}
