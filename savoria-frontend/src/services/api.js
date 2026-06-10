import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Response interceptor — handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api

// ── Menu ────────────────────────────────────────────────────────────────────
export const menuService = {
  getAll:    (params)  => api.get('/menu-items', { params }),
  getOne:    (id)      => api.get(`/menu-items/${id}`),
  create:    (data)    => api.post('/menu-items', data),
  update:    (id, data)=> api.put(`/menu-items/${id}`, data),
  destroy:   (id)      => api.delete(`/menu-items/${id}`),
  toggle:    (id)      => api.patch(`/menu-items/${id}/toggle`),
}

// ── Reservations ─────────────────────────────────────────────────────────────
export const reservationService = {
  store:     (data)    => api.post('/reservations', data),
  getAll:    (params)  => api.get('/reservations', { params }),
  updateStatus: (id, status) => api.patch(`/reservations/${id}/status`, { status }),
  destroy:   (id)      => api.delete(`/reservations/${id}`),
}

// ── Orders ───────────────────────────────────────────────────────────────────
export const orderService = {
  store:     (data)    => api.post('/orders', data),
  getAll:    (params)  => api.get('/orders', { params }),
  getOne:    (id)      => api.get(`/orders/${id}`),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export const dashboardService = {
  stats:     ()        => api.get('/dashboard/stats'),
  revenue:   ()        => api.get('/dashboard/revenue'),
}

// ── Auth ─────────────────────────────────────────────────────────────────────
export const authService = {
  login:     (data)    => api.post('/login', data),
  logout:    ()        => api.post('/logout'),
  me:        ()        => api.get('/user'),
}
