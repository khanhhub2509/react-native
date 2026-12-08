import * as SecureStore from 'expo-secure-store';

const CUSTOMER_SESSION_KEY = 'bookstore_customer_session';

export async function saveCustomerSession(session) {
  await SecureStore.setItemAsync(CUSTOMER_SESSION_KEY, JSON.stringify(session));
}

export async function getCustomerSession() {
  const raw = await SecureStore.getItemAsync(CUSTOMER_SESSION_KEY);
  return raw ? JSON.parse(raw) : null;
}

export const clearCustomerSession = () => SecureStore.deleteItemAsync(CUSTOMER_SESSION_KEY);
