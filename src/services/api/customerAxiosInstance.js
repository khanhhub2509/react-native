import axios from 'axios';
import { API_BASE_URL, API_TIMEOUT_MS, isValidApiUrl } from '../../config/environment';
import { getCustomerSession } from '../auth/sessionStore';

if (!isValidApiUrl) console.warn('EXPO_PUBLIC_API_URL phải là URL LAN hợp lệ, ví dụ http://192.168.1.10:8080.');

const customerApiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
});

customerApiClient.interceptors.request.use(async (config) => {
  const token = (await getCustomerSession())?.token;
  if (token && !config.headers?.Authorization) config.headers.Authorization = `Bearer ${token}`;
  if (__DEV__) console.log(`[Customer API] ${(config.method ?? 'GET').toUpperCase()} ${config.url}`);
  return config;
});

export default customerApiClient;
