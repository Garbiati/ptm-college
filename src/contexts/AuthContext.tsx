'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';
import { getUserByEmail } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  switchUser: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock de usuários para demonstração
const MOCK_CREDENTIALS = [
  { email: 'carlos.silva@ptm.com', password: 'director123' },
  { email: 'ana.santos@ptm.com', password: 'doctor123' },
  { email: 'pedro.costa@ptm.com', password: 'doctor123' },
];

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(() => {
    // Inicializar do localStorage de forma síncrona
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('ptm-user');
      if (storedUser) {
        try {
          return JSON.parse(storedUser);
        } catch {
          localStorage.removeItem('ptm-user');
        }
      }
    }
    return null;
  });
  const [isLoading, setIsLoading] = useState(false);

  // Marca carregamento como completo após hidratação
  useEffect(() => {
    // Effect vazio para garantir hidratação
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);

    // Verifica credenciais mock
    const validCredential = MOCK_CREDENTIALS.find(
      c => c.email === email && c.password === password
    );

    if (!validCredential) {
      setIsLoading(false);
      return false;
    }

    // Busca dados do usuário
    const response = await getUserByEmail(email);

    if (response.success && response.data) {
      setUser(response.data);
      localStorage.setItem('ptm-user', JSON.stringify(response.data));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ptm-user');
  };

  const switchUser = async (userId: string) => {
    // Função para demo - permite trocar entre usuários
    const allUsers = [
      MOCK_CREDENTIALS[0].email,
      MOCK_CREDENTIALS[1].email,
      MOCK_CREDENTIALS[2].email,
    ];

    const email = allUsers.find(e => e.includes(userId.split('-')[1] || ''));
    if (email) {
      const response = await getUserByEmail(email);
      if (response.success && response.data) {
        setUser(response.data);
        localStorage.setItem('ptm-user', JSON.stringify(response.data));
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        switchUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
