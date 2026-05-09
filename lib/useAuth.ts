'use client';

import { useEffect, useState } from 'react';
import {
  getToken,
  getStoredUser,
  isAuthenticated,
  extendTokenExpiry,
  clearAuth,
  User,
} from '@/lib/persistentSession';

/**
 * Hook to manage persistent authentication
 * Checks for stored token on mount and extends expiry on activity
 */
export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check for existing session on mount
    const storedToken = getToken();
    const storedUser = getStoredUser();

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(storedUser);
      setIsLoggedIn(true);
    }

    setLoading(false);
  }, []);

  // Extend token expiry on user activity
  useEffect(() => {
    if (!isLoggedIn) return;

    const handleActivity = () => {
      extendTokenExpiry();
    };

    // Listen for user activity
    window.addEventListener('mousedown', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('scroll', handleActivity, true);

    return () => {
      window.removeEventListener('mousedown', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('scroll', handleActivity, true);
    };
  }, [isLoggedIn]);

  const logout = () => {
    clearAuth();
    setUser(null);
    setToken(null);
    setIsLoggedIn(false);
  };

  return {
    user,
    token,
    loading,
    isLoggedIn,
    logout,
  };
};
