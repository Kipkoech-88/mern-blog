import API from './api';
export const register = (data) => API.post('/users/register', data).then(r => r.data);
export const login = (data) => API.post('/users/login', data).then(r => r.data);
export const me = () => API.get('/users/me').then(r => r.data);
