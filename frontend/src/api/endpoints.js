import API from './axios';

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
  getMe: () => API.get('/auth/me'),
  logout: () => API.post('/auth/logout'),
  forgotPassword: (data) => API.post('/auth/forgot-password', data),
  resetPassword: (data) => API.post('/auth/reset-password', data),
};

export const busAPI = {
  getAll: (params) => API.get('/buses', { params }),
  getById: (id) => API.get(`/buses/${id}`),
  create: (data) => API.post('/buses', data),
  update: (id, data) => API.put(`/buses/${id}`, data),
  delete: (id) => API.delete(`/buses/${id}`),
};

export const routeAPI = {
  getAll: (params) => API.get('/routes', { params }),
  getById: (id) => API.get(`/routes/${id}`),
  create: (data) => API.post('/routes', data),
  update: (id, data) => API.put(`/routes/${id}`, data),
  delete: (id) => API.delete(`/routes/${id}`),
};

export const tripAPI = {
  getAll: (params) => API.get('/trips', { params }),
  getAllTrips: () => API.get('/trips/all'),
  getById: (id) => API.get(`/trips/${id}`),
  create: (data) => API.post('/trips', data),
  update: (id, data) => API.put(`/trips/${id}`, data),
  delete: (id) => API.delete(`/trips/${id}`),
};

export const passengerAPI = {
  getAll: (params) => API.get('/passengers', { params }),
  getById: (id) => API.get(`/passengers/${id}`),
  create: (data) => API.post('/passengers', data),
  update: (id, data) => API.put(`/passengers/${id}`, data),
  delete: (id) => API.delete(`/passengers/${id}`),
};

export const ticketAPI = {
  getAll: (params) => API.get('/tickets', { params }),
  getById: (id) => API.get(`/tickets/${id}`),
  create: (data) => API.post('/tickets', data),
  update: (id, data) => API.put(`/tickets/${id}`, data),
  delete: (id) => API.delete(`/tickets/${id}`),
};

export const reportAPI = {
  getTickets: (params) => API.get('/reports/tickets', { params }),
  getDailySales: (params) => API.get('/reports/daily-sales', { params }),
  getDashboard: () => API.get('/reports/dashboard'),
};
