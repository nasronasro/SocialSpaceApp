import { createContext, useState, type ReactNode } from 'react';
import type { AuthContextType, LoginCredentials, RegisterData, User } from '../types';

// Create context with undefined as default (better for TypeScript)
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const isEmail = credentials.identifier.includes('@');
      
      const mockUser: User = {
        id: Date.now().toString(), 
        email: isEmail ? credentials.identifier : `${credentials.identifier}@example.com`,
        username: isEmail ? credentials.identifier.split('@')[0] : credentials.identifier,
        displayName: isEmail 
          ? credentials.identifier.split('@')[0].charAt(0).toUpperCase() + credentials.identifier.split('@')[0].slice(1)
          : credentials.identifier.charAt(0).toUpperCase() + credentials.identifier.slice(1),
        bio: 'Welcome to my blog!',
        avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(
          isEmail ? credentials.identifier.split('@')[0] : credentials.identifier
        )}&background=random`,
        dateJoined: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
      };
      
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setError(null);
    localStorage.removeItem('user');
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    setError(null);
    try {
      // TODO: Replace with actual API call
      const mockUser: User = {
        id: '1',
        email: data.email,
        username: data.username,
        displayName: data.displayName,
        bio: data.bio,
        dateJoined: new Date().toISOString(),
      };
      setUser(mockUser);
      localStorage.setItem('user', JSON.stringify(mockUser));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);
  
  const updateProfile = async (userData: Partial<User>) => {
    if (!user) return;
    setUser({ ...user, ...userData });
  };

  const value: AuthContextType = {
    user,
    isLoading,
    error,
    isAuthenticated: !!user,
    login,          
    logout,         
    register,       
    clearError,     
    updateProfile,  
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

