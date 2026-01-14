// ============================================
// PTM College - Contexto de Autenticação
// ============================================
// Gerencia estado de autenticação do usuário
// Integra com API de backend para login/logout
// ============================================

'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';

// ============================================
// Tipos
// ============================================

interface AuthContextType {
  /** Usuário autenticado ou null se não logado */
  user: User | null;
  /** Token JWT atual */
  token: string | null;
  /** Indica se está carregando estado inicial */
  isLoading: boolean;
  /** Indica se há um usuário autenticado */
  isAuthenticated: boolean;
  /** Realiza login com email e senha */
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  /** Realiza logout */
  logout: () => Promise<void>;
  /** Atualiza dados do usuário */
  refreshUser: () => Promise<void>;
}

// ============================================
// Contexto
// ============================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ============================================
// Provider
// ============================================

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Provider de autenticação
 * Gerencia estado de login/logout e persiste em localStorage
 */
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Inicializa estado de autenticação
   * Verifica se há token salvo e valida com a API
   */
  useEffect(() => {
    const initAuth = async () => {
      try {
        // Tenta recuperar token do localStorage
        const savedToken = localStorage.getItem('ptm-token');
        const savedUser = localStorage.getItem('ptm-user');

        if (savedToken && savedUser) {
          // Valida token com a API
          const response = await fetch('/api/auth/me', {
            headers: {
              Authorization: `Bearer ${savedToken}`,
            },
          });

          if (response.ok) {
            const data = await response.json();
            if (data.success && data.data) {
              setUser(data.data as User);
              setToken(savedToken);
            } else {
              // Token inválido - limpa dados
              localStorage.removeItem('ptm-token');
              localStorage.removeItem('ptm-user');
            }
          } else {
            // Token expirado ou inválido
            localStorage.removeItem('ptm-token');
            localStorage.removeItem('ptm-user');
          }
        }
      } catch (error) {
        console.error('Erro ao inicializar autenticação:', error);
        // Fallback: tenta usar dados do localStorage
        const savedUser = localStorage.getItem('ptm-user');
        if (savedUser) {
          try {
            setUser(JSON.parse(savedUser));
          } catch {
            localStorage.removeItem('ptm-user');
          }
        }
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  /**
   * Realiza login do usuário
   * @param email - Email do usuário
   * @param password - Senha do usuário
   * @returns Resultado do login
   */
  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      setIsLoading(true);

      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success && data.data) {
        const { user: userData, token: authToken } = data.data;

        // Salva no estado
        setUser(userData);
        setToken(authToken);

        // Persiste no localStorage
        localStorage.setItem('ptm-token', authToken);
        localStorage.setItem('ptm-user', JSON.stringify(userData));

        return { success: true };
      }

      return {
        success: false,
        error: data.error || 'Erro ao fazer login',
      };
    } catch (error) {
      console.error('Erro no login:', error);
      return {
        success: false,
        error: 'Erro de conexão. Tente novamente.',
      };
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Realiza logout do usuário
   * Remove dados locais e invalida sessão no servidor
   */
  const logout = async (): Promise<void> => {
    try {
      // Chama API de logout para invalidar sessão
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    } finally {
      // Limpa estado local independente do resultado
      setUser(null);
      setToken(null);
      localStorage.removeItem('ptm-token');
      localStorage.removeItem('ptm-user');
    }
  };

  /**
   * Atualiza dados do usuário a partir da API
   */
  const refreshUser = async (): Promise<void> => {
    if (!token) return;

    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.data) {
          setUser(data.data);
          localStorage.setItem('ptm-user', JSON.stringify(data.data));
        }
      }
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ============================================
// Hook
// ============================================

/**
 * Hook para acessar contexto de autenticação
 * @throws Error se usado fora do AuthProvider
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
