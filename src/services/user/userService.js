import apiClient from '../api/customerAxiosInstance';
export const getCustomers = () => apiClient.get('/customers').then(({ data }) => data);
export const getCustomer = (id) => apiClient.get(`/customers/${id}`).then(({ data }) => data);
export const createCustomer = (payload) => apiClient.post('/customers/create', payload).then(({ data }) => data);
export const updateCustomer = (id, payload) => apiClient.put(`/customers/${id}`, payload).then(({ data }) => data);
export const getMyCustomerProfile = () => apiClient.get('/api/customer/auth/me').then(({ data }) => data);
export const updateMyCustomerProfile = (payload) => apiClient.put('/api/customer/auth/me', payload).then(({ data }) => data);
