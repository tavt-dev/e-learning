import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';
import { STORAGE_KEYS } from '../constants';
import { useOptionalDataSync } from './DataSyncContext';

const AuthContext = createContext();

const decodeToken = (token) => {
  try {
    const decoded = jwtDecode(token);
    return {
      username: decoded.sub || decoded.username || 'User',
      role: decoded.role || 'USER',
      email: decoded.email || ''
    };
  } catch (error) {
    console.error('Invalid token:', error);
    return null;
  }
};

const persistUser = (userData) => {
  if (!userData) return;
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userData));
};

const clearStoredAuth = () => {
  localStorage.removeItem(STORAGE_KEYS.TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER);
};

export const AuthProvider = ({ children }) => {
  const dataSync = useOptionalDataSync();

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const syncAuthState = useCallback(() => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    const storedUser = localStorage.getItem(STORAGE_KEYS.USER);

    if (token && storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        return;
      } catch (error) {
        console.error('Invalid stored user data:', error);
        clearStoredAuth();
      }
    }

    if (token && !storedUser) {
      const userData = decodeToken(token);
      if (userData) {
        setUser(userData);
        persistUser(userData);
        return;
      }
      clearStoredAuth();
    }

    if (!token) {
      setUser(null);
    }
  }, []);

  // Check authentication status on mount
  useEffect(() => {
    syncAuthState();
    setIsLoading(false);
  }, [syncAuthState]);

  // Sync auth state across tabs
  useEffect(() => {
    const handleStorage = (event) => {
      if ([STORAGE_KEYS.TOKEN, STORAGE_KEYS.USER].includes(event.key)) {
        syncAuthState();
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [syncAuthState]);

  // Listen for auth:logout event from API interceptor
  useEffect(() => {
    const handleLogout = () => {
      setUser(null);
      // Navigation will be handled by the component that triggers login redirect
    };

    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const login = (token, userOverride) => {
    if (!token) return;
    localStorage.setItem(STORAGE_KEYS.TOKEN, token);
    const userData = userOverride || decodeToken(token);

    if (!userData) {
      clearStoredAuth();
      return;
    }

    setUser(userData);
    persistUser(userData);
    if (dataSync) {
      dataSync.emitAuthUpdate({ action: 'login', user: userData });
    }
  };

  const logout = () => {
    clearStoredAuth();
    setUser(null);
    if (dataSync) {
      dataSync.emitAuthUpdate({ action: 'logout' });
    }
  };

  // Check if user is admin
  const isAdmin = user?.role === 'ADMIN';

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    isAdmin
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook để sử dụng auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
