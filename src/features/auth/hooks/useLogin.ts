// features/auth/hooks/useLogin.ts
import { useState } from 'react';
import { useAuth } from './useAuth';
import type { LoginCredentials } from '../types';
import { validateLoginCredentials, formatValidationErrors } from '../utils/validation';

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { login: contextLogin } = useAuth();

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const validationErrors = validateLoginCredentials(credentials);
      if (validationErrors.length > 0) {
        throw new Error(formatValidationErrors(validationErrors));
      }
      const isEmail = credentials.identifier.includes('@');
      if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(credentials.identifier)) {
        throw new Error('Please enter a valid email address');
      }

      await contextLogin(credentials);
      
      return { success: true };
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