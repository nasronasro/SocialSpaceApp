import { useState } from 'react';

import type { LoginCredentials } from '../types';
import { useAuth } from './useAuth';

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login: contextLogin } = useAuth();

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);
    
    try {

      if (!credentials.identifier.trim()) {
        throw new Error('Email or username is required');
      }
      if (!credentials.password.trim()) {
        throw new Error('Password is required');
      }
      
      await contextLogin(credentials);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err; 
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  return {
    login,
    isLoading,
    error,
    clearError,
  };
}