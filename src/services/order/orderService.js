import apiClient from '../api/customerAxiosInstance';
export const getOrders = () => apiClient.get('/orders').then(({ data }) => data);
export const getOrder = (id) => apiClient.get(`/orders/${id}`).then(({ data }) => data);
export const createOrder = (payload) => apiClient.post('/orders/create', payload).then(({ data }) => data);
