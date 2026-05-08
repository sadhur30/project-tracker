import axios from 'axios';

const API_URL = 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const register = (name, email, password) =>
  api.post('/auth/register', { name, email, password });

// Clients
export const getClients = () => api.get('/clients');
export const getClient = (id) => api.get('/clients/' + id);
export const createClient = (data) => api.post('/clients', data);
export const updateClient = (id, data) => api.put('/clients/' + id, data);
export const deleteClient = (id) => api.delete('/clients/' + id);

// Employees
export const getEmployees = () => api.get('/employees');
export const getEmployee = (id) => api.get('/employees/' + id);
export const createEmployee = (data) => api.post('/employees', data);
export const updateEmployee = (id, data) => api.put('/employees/' + id, data);
export const deleteEmployee = (id) => api.delete('/employees/' + id);

// Projects
export const getProjects = () => api.get('/projects');
export const getProject = (id) => api.get('/projects/' + id);
export const createProject = (data) => api.post('/projects', data);
export const updateProject = (id, data) => api.put('/projects/' + id, data);
export const deleteProject = (id) => api.delete('/projects/' + id);

// Tasks
export const getTasks = () => api.get('/tasks');
export const getTask = (id) => api.get('/tasks/' + id);
export const createTask = (data) => api.post('/tasks', data);
export const updateTask = (id, data) => api.put('/tasks/' + id, data);
export const deleteTask = (id) => api.delete('/tasks/' + id);

export default api;