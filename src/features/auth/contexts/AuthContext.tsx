import { createContext, useState, type ReactNode } from 'react';
import type { AuthContextType, ChangePasswordData, LoginCredentials, RegisterData, UpdateProfileData, User } from '../types';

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

  const updateAccount = async (data: UpdateProfileData) => {
  setIsLoading(true);
  setError(null);
  try {
    if (!user) throw new Error('Not authenticated');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const updatedUser = {
      ...user,
      ...data,
      // Only update fields that were provided
      displayName: data.displayName || user.displayName,
      bio: data.bio !== undefined ? data.bio : user.bio,
      avatarUrl: data.avatarUrl || user.avatarUrl,
    };
    
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Update failed';
    setError(message);
    throw err;
  } finally {
    setIsLoading(false);
  }
};

const changePassword = async (data: ChangePasswordData) => {
  setIsLoading(true);
  setError(null);
  try {
    if (!user) throw new Error('Not authenticated');
    

    await new Promise(resolve => setTimeout(resolve, 1000));
    

    console.log('Password changed successfully', {
      userId: user.id,

    });

  } catch (err) {
    const message = err instanceof Error ? err.message : 'Password change failed';
    setError(message);
    throw err;
  } finally {
    setIsLoading(false);
  }
};

const deleteAccount = async () => {
  setIsLoading(true);
  setError(null);
  try {
    if (!user) throw new Error('Not authenticated');
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Clear user data
    setUser(null);
    localStorage.removeItem('user');
    
    // In real app, call backend to delete account
    console.log('Account deleted:', user.id);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Account deletion failed';
    setError(message);
    throw err;
  } finally {
    setIsLoading(false);
  }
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
    updateAccount, 
    changePassword, 
    deleteAccount,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

