import { useState } from 'react';
import { useAuth } from './useAuth';
import { validators } from '../utils/validation';
import type { ChangePasswordData } from '../types';

export function usePasswordChange() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const { changePassword } = useAuth();

  const updatePassword = async (data: ChangePasswordData) => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      // Validation
      const errors: string[] = [];
      
      if (!data.currentPassword.trim()) {
        errors.push('Current password is required');
      }
      
      if (!data.newPassword.trim()) {
        errors.push('New password is required');
      } else if (data.newPassword.length < 8) {
        errors.push('New password must be at least 8 characters');
      } else if (!validators.isStrongPassword(data.newPassword)) {
        errors.push('New password must contain uppercase, lowercase, and a number');
      }
      
      if (data.newPassword !== data.confirmNewPassword) {
        errors.push('New passwords do not match');
      }
      
      if (data.currentPassword === data.newPassword) {
        errors.push('New password must be different from current password');
      }
      
      if (errors.length > 0) {
        throw new Error(errors.join(', '));
      }
      
      // Call context function
      await changePassword(data);
      
      setSuccess(true);
      return { success: true };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Password change failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);
  const clearSuccess = () => setSuccess(false);

  return {
    updatePassword,
    isLoading,
    error,
    success,
    clearError,
    clearSuccess,
  };
}