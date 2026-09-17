import axios from 'axios';

const adminApi = axios.create({
  baseURL: '/api/admin',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Attach JWT token automatically
adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const adminLogin = async (email, password) => {
  const response = await adminApi.post('/login', { email, password });
  if (response.data?.token) {
    localStorage.setItem('adminToken', response.data.token);
    localStorage.setItem('adminUser', JSON.stringify(response.data.user));
  }
  return response.data;
};

export const adminLogout = () => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
};

export const getAdminStats = async () => {
  const response = await adminApi.get('/stats');
  return response.data;
};

export const getAdminBlogs = async () => {
  const response = await adminApi.get('/blogs');
  return response.data;
};

export const getAdminTechUpdates = async () => {
  const response = await adminApi.get('/tech-updates');
  return response.data;
};

export const createAdminBlog = async (data) => {
  const response = await adminApi.post('/blogs', data);
  return response.data;
};

export const updateAdminBlog = async (id, data) => {
  const response = await adminApi.put(`/blogs/${id}`, data);
  return response.data;
};

export const deleteAdminBlog = async (id) => {
  const response = await adminApi.delete(`/blogs/${id}`);
  return response.data;
};

export const togglePublishBlog = async (id) => {
  const response = await adminApi.patch(`/blogs/${id}/publish`);
  return response.data;
};

export const updateAdminTechUpdate = async (id, data) => {
  const response = await adminApi.put(`/tech-updates/${id}`, data);
  return response.data;
};

export const deleteAdminTechUpdate = async (id) => {
  const response = await adminApi.delete(`/tech-updates/${id}`);
  return response.data;
};

// Gemini Tools (All run exclusively on backend)
export const geminiToolGenerateSummary = async (title, content) => {
  const response = await adminApi.post('/tools/generate-summary', { title, content });
  return response.data;
};

export const geminiToolGenerateTags = async (title, content, category) => {
  const response = await adminApi.post('/tools/generate-tags', { title, content, category });
  return response.data;
};

export const geminiToolGenerateArticle = async (topic, category) => {
  const response = await adminApi.post('/tools/generate-article', { topic, category });
  return response.data;
};

export const geminiToolImproveContent = async (content, instruction) => {
  const response = await adminApi.post('/tools/improve-content', { content, instruction });
  return response.data;
};

export default adminApi;
