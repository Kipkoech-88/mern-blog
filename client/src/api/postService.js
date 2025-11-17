import API from './api';
export const getPosts = () => API.get('/posts').then(r => r.data);
export const getPost = (id) => API.get(`/posts/${id}`).then(r => r.data);
export const createPost = (formData) => API.post('/posts', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data);
export const updatePost = (id, formData) => API.put(`/posts/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then(r => r.data);
export const deletePost = (id) => API.delete(`/posts/${id}`).then(r => r.data);
export const addComment = (postId, content) => API.post(`/posts/${postId}/comments`, { content }).then(r => r.data);
export const deleteComment = (postId, commentId) => API.delete(`/posts/${postId}/comments/${commentId}`).then(r => r.data);
