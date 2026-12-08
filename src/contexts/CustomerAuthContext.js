import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getCustomerSession, loginCustomer, logoutCustomer, registerCustomer } from '../services/auth/authService';

const CustomerAuthContext = createContext(null);

export function CustomerAuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [restoring, setRestoring] = useState(true);

  useEffect(() => { getCustomerSession().then(setSession).catch(() => setSession(null)).finally(() => setRestoring(false)); }, []);
  const value = useMemo(() => ({
    session, restoring,
    login: async (email, password) => { const next = await loginCustomer(email, password); setSession(next); return next; },
    register: registerCustomer,
    logout: async () => { await logoutCustomer(); setSession(null); },
  }), [session, restoring]);
  return <CustomerAuthContext.Provider value={value}>{children}</CustomerAuthContext.Provider>;
}

export const useCustomerAuth = () => useContext(CustomerAuthContext);
