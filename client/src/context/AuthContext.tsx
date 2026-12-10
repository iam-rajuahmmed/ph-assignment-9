'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '@/types';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: 'student' | 'tutor') => Promise<boolean>;
  socialLoginGoogle: (role?: 'student' | 'tutor') => Promise<boolean>;
  logout: () => void;
  updateUser: (updatedUser: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';

function safeJsonParse<T>(value: string | null, fallback: T): T {
  if (!value || value === 'undefined' || value === 'null') return fallback;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Restore session from localStorage on initial load safely (prevents redirect on reload)
  useEffect(() => {
    const initAuth = () => {
      try {
        if (typeof window !== 'undefined') {
          const storedUserStr = localStorage.getItem('mentorlagbe_user');
          const storedToken = localStorage.getItem('mentorlagbe_token');

          const parsedUser = safeJsonParse<User | null>(storedUserStr, null);
          if (parsedUser && storedToken) {
            setUser(parsedUser);
            setToken(storedToken);
          }
        }
      } catch (e) {
        console.warn('Error restoring session:', e);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || 'Login failed. Please verify your credentials.');
        setLoading(false);
        return false;
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('mentorlagbe_user', JSON.stringify(data.user));
      localStorage.setItem('mentorlagbe_token', data.token);

      toast.success(data.message || `Welcome back, ${data.user.name}!`);
      setLoading(false);
      return true;
    } catch (err: any) {
      toast.error('Unable to connect to server. Please try again.');
      setLoading(false);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string, role: 'student' | 'tutor'): Promise<boolean> => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || 'Registration failed.');
        setLoading(false);
        return false;
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('mentorlagbe_user', JSON.stringify(data.user));
      localStorage.setItem('mentorlagbe_token', data.token);

      toast.success(data.message || 'Account created successfully!');
      setLoading(false);
      return true;
    } catch (err: any) {
      toast.error('Registration failed. Please check your network connection.');
      setLoading(false);
      return false;
    }
  };

  const socialLoginGoogle = async (role: 'student' | 'tutor' = 'student'): Promise<boolean> => {
    setLoading(true);
    try {
      const randomSeed = Math.random().toString(36).substring(7);
      const demoGoogleUser = {
        name: `Google User (${role === 'tutor' ? 'Tutor' : 'Student'})`,
        email: `google_${randomSeed}@mentorlagbe.com`,
        role: role,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomSeed}`
      };

      const res = await fetch(`${API_URL}/api/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(demoGoogleUser),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || 'Google authentication failed.');
        setLoading(false);
        return false;
      }

      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('mentorlagbe_user', JSON.stringify(data.user));
      localStorage.setItem('mentorlagbe_token', data.token);

      toast.success(`Signed in with Google as ${data.user.name}`);
      setLoading(false);
      return true;
    } catch (err) {
      toast.error('Google login failed.');
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('mentorlagbe_user');
    localStorage.removeItem('mentorlagbe_token');
    toast.success('Signed out successfully.');
  };

  const updateUser = (updatedUser: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return null;
      const merged = { ...prev, ...updatedUser };
      localStorage.setItem('mentorlagbe_user', JSON.stringify(merged));
      return merged;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        socialLoginGoogle,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
