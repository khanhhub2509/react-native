import customerApiClient from '../api/customerAxiosInstance';
import { clearCustomerSession, getCustomerSession, saveCustomerSession } from './sessionStore';

export async function registerCustomer(payload) {
  return customerApiClient.post('/api/customer/auth/register', payload).then(({ data }) => data);
}

export async function loginCustomer(email, password) {
  const { data } = await customerApiClient.post('/api/customer/auth/login', { email, password });
  const session = { token: data.token, user: data.user, role: data.role };
  await saveCustomerSession(session);
  return session;
}

export const getCurrentCustomer = () => customerApiClient.get('/api/customer/auth/me').then(({ data }) => data);
export const logoutCustomer = async () => { try { await customerApiClient.post('/api/customer/auth/logout'); } finally { await clearCustomerSession(); } };
export { getCustomerSession };
