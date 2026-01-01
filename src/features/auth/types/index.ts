
// Core data types
export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  bio?: string;
  avatarUrl?: string;
  dateJoined: string;
  lastLogin?: string;
  isOnline?: boolean;
}

// Request/Input types
export interface LoginCredentials {
  identifier: string; // can be either email or 
  password: string;
}

export interface RegisterData extends LoginCredentials {
  email:string;
  username: string;
  displayName: string;
  password: string;
  bio?: string;
}

// State types
export interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

// Context/API types
export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<void>;
  clearError: () => void;
  updateProfile: (userData: Partial<User>) => Promise<void>;
}

// Utility types (optional)
export type AuthStatus = 'idle' | 'loading' | 'succeeded' | 'failed';