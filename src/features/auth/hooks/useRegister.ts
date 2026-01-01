// features/auth/hooks/useRegister.ts
import { useState } from 'react';
import { useAuth } from './useAuth';
import type { RegisterData } from '../types';

import { validateRegisterData, formatValidationErrors } from '../utils/validation';

export function useRegister() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const { register: contextRegister } = useAuth();

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      // Step 1: Validation
      const validationErrors = validateRegisterData(data);
      if (validationErrors.length > 0) {
        throw new Error(formatValidationErrors(validationErrors));
      }
      
      await contextRegister(data);
      
      setSuccess(true);
      
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      setError(message);
      throw err; 
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);
  const clearSuccess = () => setSuccess(false);

  return {
    register,
    isLoading,
    error,
    success,
    clearError,
    clearSuccess,
  };
}