import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authService } from '@/services/authService';

interface AuthContextType {
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  register: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = '@auth_token';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadToken();
  }, []);

  const loadToken = async () => {
    try {
      const storedToken = await AsyncStorage.getItem(TOKEN_KEY);
      if (storedToken) {
        setToken(storedToken);
      }
    } catch (error) {
      console.error('Error loading token:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      console.log('Login attempt:', email); // Debug
      const response = await authService.login({ email, password });
      console.log('Login response:', response); // Debug
      
      if (response.isSuccess && response.data?.token) {
        const token = response.data.token;
        await AsyncStorage.setItem(TOKEN_KEY, token);
        setToken(token);
        return { success: true };
      }
      
      return { 
        success: false, 
        message: response.message || 'Giriş başarısız' 
      };
    } catch (error) {
      console.error('Login catch error:', error); // Debug
      return { 
        success: false, 
        message: error instanceof Error ? error.message : 'Bir hata oluştu' 
      };
    }
  };

  const register = async (email: string, password: string) => {
    try {
      const response = await authService.register({ email, password });
      
      if (response.isSuccess && response.data?.token) {
        const token = response.data.token;
        await AsyncStorage.setItem(TOKEN_KEY, token);
        setToken(token);
        return { success: true };
      }
      
      return { 
        success: false, 
        message: response.message || 'Kayıt başarısız' 
      };
    } catch (error) {
      return { 
        success: false, 
        message: error instanceof Error ? error.message : 'Bir hata oluştu' 
      };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.removeItem(TOKEN_KEY);
      setToken(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        isLoading,
        isAuthenticated: !!token,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

