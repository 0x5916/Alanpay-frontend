import React, { 
  createContext, 
  useContext, 
  useState, 
  useEffect, 
  useCallback,
  useMemo,
  type ReactNode 
} from 'react';
import type { User, LoginRequest, RegisterRequest, AuthContextType } from '../types';
import paymentAPI from '../services/api';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const login = useCallback(async (credentials: LoginRequest): Promise<boolean> => {
    try {
      setIsLoading(true);
      const response = await paymentAPI.login(credentials);
      
      if (response.success && response.data) {
        const token: string = response.data.token;
        paymentAPI.setToken(token);
        await refreshUser();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (data: RegisterRequest): Promise<boolean> => {
    try {
      setIsLoading(true);
      const response = await paymentAPI.register(data);
      return response.success;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const refreshUser = useCallback(async (): Promise<void> => {
    try {
      setIsLoading(true);
      const response = await paymentAPI.getCurrentUser();
      if (response.success && response.data) {
        setUser(response.data);
      } else {
        document.cookie = 'access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        setUser(null);
      }
    } catch (error) {
      console.error('Refresh user error:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback((): void => {
    paymentAPI.logout();
    setUser(null);
  }, []);

  useEffect(() => {
    const initializeAuth = async () => {
      console.log('Initializing auth context...');
      const token = document.cookie.split('; ').find(row => row.startsWith('access_token='));
      if (token) {
        try {
          const response = await paymentAPI.getCurrentUser();
          if (response.success && response.data) {
            setUser(response.data);
          } else {
            document.cookie = 'access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
          }
        } catch (error) {
          console.error('Auth initialization error:', error);
          document.cookie = 'access_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        }
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const value: AuthContextType = useMemo(() => ({
    user,
    login,
    logout,
    register,
    refreshUser,
    isLoading,
  }), [user, login, logout, register, refreshUser, isLoading]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
