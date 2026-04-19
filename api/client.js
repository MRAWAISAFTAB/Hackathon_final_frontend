import axios from 'axios';

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Attach JWT token to every request
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('helphub_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally — clear token and redirect to login
client.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('helphub_token');
      localStorage.removeItem('helphub_user');
      window.location.href = '/auth';
    }
    return Promise.reject(err);
  }
);

// ─── Auth ────────────────────────────────────────────────────────────────────
export const authAPI = {
  login: (email, password) => client.post('/auth/login', { email, password }),
  register: (name, email, password, role) => client.post('/auth/register', { name, email, password, role }),
  me: () => client.get('/auth/me'),
};

// ─── Requests ────────────────────────────────────────────────────────────────
export const requestsAPI = {
  getAll: (params = {}) => client.get('/requests', { params }),
  getOne: (id) => client.get(`/requests/${id}`),
  create: (data) => client.post('/requests', data),
  updateStatus: (id, status) => client.patch(`/requests/${id}/status`, { status }),
  registerInterest: (id) => client.patch(`/requests/${id}/interest`),
};

// ─── Messages ────────────────────────────────────────────────────────────────
export const messagesAPI = {
  getInbox: () => client.get('/messages'),
  getConversations: () => client.get('/messages/conversations'),
  send: (receiver_id, content) => client.post('/messages', { receiver_id, content }),
  markRead: (id) => client.patch(`/messages/${id}/read`),
};

// ─── Notifications ────────────────────────────────────────────────────────────
export const notificationsAPI = {
  getAll: () => client.get('/notifications'),
  markRead: (id) => client.patch(`/notifications/${id}/read`),
  markAllRead: () => client.patch('/notifications/read-all'),
};

export default client;
