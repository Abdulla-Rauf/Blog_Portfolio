import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 12000,
});

export const fetchProjects = async (category) => {
  const params = category && category !== 'All' ? { category } : {};
  const response = await api.get('/projects', { params });
  return response.data;
};

export const fetchProjectBySlug = async (slug) => {
  const response = await api.get(`/projects/${slug}`);
  return response.data;
};

export const fetchExperience = async () => {
  const response = await api.get('/experience');
  return response.data;
};

export const fetchSkills = async () => {
  const response = await api.get('/skills');
  return response.data;
};

export const fetchBlogs = async (category, search) => {
  const params = {};
  if (category && category !== 'ALL') params.category = category;
  if (search && search.trim() !== '') params.search = search;
  const response = await api.get('/blog', { params });
  return response.data;
};

export const fetchBlogBySlug = async (slug) => {
  const response = await api.get(`/blog/${slug}`);
  return response.data;
};

export const fetchTechUpdates = async (category, search) => {
  const params = {};
  if (category && category !== 'ALL') params.category = category;
  if (search && search.trim() !== '') params.search = search;
  const response = await api.get('/tech-updates', { params });
  return response.data;
};

export const fetchTechUpdateById = async (id) => {
  const response = await api.get(`/tech-updates/${id}`);
  return response.data;
};

export const triggerLiveTechSync = async () => {
  const response = await api.post('/tech-updates/sync');
  return response.data;
};

export const sendContactMessage = async (data) => {
  const response = await api.post('/contact', data);
  return response.data;
};

export const queryGeminiAI = async (message, history = []) => {
  const response = await api.post('/ai/chat', { message, history });
  return response.data;
};

export const requestAISummary = async (title, content) => {
  const response = await api.post('/ai/summarize', { title, content });
  return response.data;
};

export const fetchBio = async () => {
  const response = await api.get('/ai/bio');
  return response.data;
};

export default api;
