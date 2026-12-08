import apiClient from '../api/customerAxiosInstance';
export const getCarts = () => apiClient.get('/carts').then(({ data }) => data);
export const getCartDetails = () => apiClient.get('/cart-details').then(({ data }) => data);
export const createCart = (payload) => apiClient.post('/carts/create', payload).then(({ data }) => data);
export const createCartDetail = (payload) => apiClient.post('/cart-details/create', payload).then(({ data }) => data);
export const updateCartDetail = (id, payload) => apiClient.put(`/cart-details/${id}`, payload).then(({ data }) => data);
export const removeCartDetail = (id) => apiClient.delete(`/cart-details/${id}`);
