/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User } from '../shared/types/User';

type Session = { token: string; username: string };

type AuthContextType = {
  user: User | null;
  login: (user: User, remember: boolean) => Promise<string | null>;
  register: (user: User) => Promise<string | null>;
  logout: () => void;
  deleteAccount: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

async function post(url: string, body: User) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { ok: res.ok, data: await res.json() };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => {
    try {
      return JSON.parse(localStorage.getItem('session') || 'null');
    } catch {
      return null;
    }
  });

  const login = async (u: User, remember: boolean) => {
    const { ok, data } = await post('/api/login', u);
    if (!ok) return data.error as string;
    setSession(data);
    if (remember) localStorage.setItem('session', JSON.stringify(data));
    return null;
  };

  const register = async (u: User) => {
    const { ok, data } = await post('/api/register', u);
    return ok ? null : (data.error as string);
  };

  const logout = () => {
    localStorage.removeItem('session');
    setSession(null);
  };

  const deleteAccount = async () => {
    await fetch('/api/me', {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${session?.token}` },
    });
    logout();
  };

  const user = session ? { username: session.username } : null;

  return (
    <AuthContext.Provider value={{ user, login, register, logout, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
