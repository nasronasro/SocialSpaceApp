import type { LoginCredentials } from "../types";

export function validateLoginCredentials(credentials: LoginCredentials): string[] {
  const errors: string[] = [];
  
  if (!credentials.identifier.trim()) {
    errors.push('Email or username is required');
  }
  
  if (!credentials.password.trim()) {
    errors.push('Password is required');
  }
  
  return errors;
}