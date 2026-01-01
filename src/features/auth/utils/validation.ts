import type { LoginCredentials, RegisterData } from "../types";


// Reusable validation helpers
export const validators = {
  isEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },
  
  isUsername: (username: string): boolean => {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
  },
  
  isStrongPassword: (password: string): boolean => {
    // At least 8 chars, 1 uppercase, 1 lowercase, 1 number
    const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return strongRegex.test(password);
  },
  
  isDisplayName: (displayName: string): boolean => {
    return displayName.trim().length >= 2 && displayName.trim().length <= 50;
  },
};

// Validation functions
export function validateLoginCredentials(credentials: LoginCredentials): string[] {
  const errors: string[] = [];
  
  if (!credentials.identifier.trim()) {
    errors.push('Email or username is required');
  }
  
  if (!credentials.password.trim()) {
    errors.push('Password is required');
  } else if (credentials.password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }
  
  return errors;
}

export function validateRegisterData(data: RegisterData): string[] {
  const errors: string[] = [];
  
  // Email validation
  if (!data.email.trim()) {
    errors.push('Email is required');
  } else if (!validators.isEmail(data.email)) {
    errors.push('Please enter a valid email address');
  }
  
  // Username validation
  if (!data.username.trim()) {
    errors.push('Username is required');
  } else if (!validators.isUsername(data.username)) {
    errors.push('Username must be 3-20 characters (letters, numbers, underscores)');
  }
  
  // Password validation
  if (!data.password.trim()) {
    errors.push('Password is required');
  } else if (data.password.length < 8) {
    errors.push('Password must be at least 8 characters');
  } else if (!validators.isStrongPassword(data.password)) {
    errors.push('Password must contain uppercase, lowercase, and a number');
  }
  
  // Display name validation
  if (!data.displayName.trim()) {
    errors.push('Display name is required');
  } else if (!validators.isDisplayName(data.displayName)) {
    errors.push('Display name must be 2-50 characters');
  }
  
  // Optional bio validation
  if (data.bio && data.bio.length > 500) {
    errors.push('Bio cannot exceed 500 characters');
  }
  
  return errors;
}

// Utility function for displaying errors in UI
export function formatValidationErrors(errors: string[]): string {
  return errors.join('. ');
}