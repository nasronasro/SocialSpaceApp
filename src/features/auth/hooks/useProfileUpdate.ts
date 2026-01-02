// features/auth/hooks/useProfileUpdate.ts
import { useState } from 'react';
import { useAuth } from './useAuth';
import { validators } from '../utils/validation';
import type { UpdateProfileData } from '../types';

export function useProfileUpdate() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const { updateAccount, user } = useAuth();

  const updateProfile = async (data: UpdateProfileData) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      // Validation
      const errors: string[] = [];
      
      if (data.displayName && !validators.isDisplayName(data.displayName)) {
        errors.push('Display name must be 2-50 characters');
      }
      
      if (data.bio && data.bio.length > 500) {
        errors.push('Bio cannot exceed 500 characters');
      }
      
      if (errors.length > 0) {
        throw new Error(errors.join(', '));
      }
      
      // Call context function
      await updateAccount(data);
      
      setSuccess(true);
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Profile update failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);
  const clearSuccess = () => setSuccess(false);

  return {
    updateProfile,
    isLoading,
    error,
    success,
    clearError,
    clearSuccess,
    currentUser: user,
  };
}