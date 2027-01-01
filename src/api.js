const API_BASE = 'http://localhost:5000/api';

export async function apiRequest(endpoint, options = {}) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  register: (email, password, role) =>
    apiRequest('/register', { method: 'POST', body: JSON.stringify({ email, password, role }) }),

  login: (email, password) =>
    apiRequest('/login', { method: 'POST', body: JSON.stringify({ email, password }) }),

  saveProfile: (profileData) =>
    apiRequest('/profile', { method: 'POST', body: JSON.stringify(profileData) }),

  submitProduct: (payload) =>
    apiRequest('/submissions', { method: 'POST', body: JSON.stringify(payload) }),

  getSubmissions: () =>
    apiRequest('/submissions'),

  updateSubmissionStatus: (id, status) =>
    apiRequest(`/submissions/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),

  deleteSubmission: (id) =>
    apiRequest(`/submissions/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  getOrders: () =>
    apiRequest('/orders'),

  updateOrderStatus: (id, status) =>
    apiRequest(`/orders/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};
