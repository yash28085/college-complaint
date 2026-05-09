// Persistent Session Management - No need to login repeatedly
// Token is stored in localStorage and remembered for 30 days

const TOKEN_KEY = 'auth_token';
const TOKEN_EXPIRY_KEY = 'auth_token_expiry';
const USER_KEY = 'auth_user';
const TOKEN_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 days in milliseconds

export interface User {
  _id: string;
  name: string;
  email: string;
  studentId: string;
  role: 'student' | 'admin' | 'staff';
}

/**
 * Save authentication token with expiry
 * Token remains valid for 30 days
 */
export const saveToken = (token: string, user: User) => {
  try {
    const expiryTime = new Date().getTime() + TOKEN_DURATION;
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTime.toString());
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error saving token:', error);
  }
};

/**
 * Get stored authentication token
 */
export const getToken = (): string | null => {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);

    if (!token || !expiry) return null;

    // Check if token has expired
    if (new Date().getTime() > parseInt(expiry)) {
      clearAuth();
      return null;
    }

    return token;
  } catch (error) {
    console.error('Error getting token:', error);
    return null;
  }
};

/**
 * Get stored user data
 */
export const getStoredUser = (): User | null => {
  try {
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    return JSON.parse(userStr);
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return getToken() !== null;
};

/**
 * Extend token expiry (called on each request for improved UX)
 * This way, active users stay logged in without needing to login again
 */
export const extendTokenExpiry = () => {
  try {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      const expiryTime = new Date().getTime() + TOKEN_DURATION;
      localStorage.setItem(TOKEN_EXPIRY_KEY, expiryTime.toString());
    }
  } catch (error) {
    console.error('Error extending token:', error);
  }
};

/**
 * Clear authentication data
 */
export const clearAuth = () => {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_EXPIRY_KEY);
    localStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error('Error clearing auth:', error);
  }
};

/**
 * Get remaining time before token expires (in milliseconds)
 */
export const getTokenTimeRemaining = (): number => {
  try {
    const expiry = localStorage.getItem(TOKEN_EXPIRY_KEY);
    if (!expiry) return 0;
    return Math.max(0, parseInt(expiry) - new Date().getTime());
  } catch (error) {
    return 0;
  }
};

/**
 * Get remaining time as formatted string
 */
export const getTokenExpiryString = (): string => {
  const remaining = getTokenTimeRemaining();
  if (remaining === 0) return 'Expired';

  const days = Math.floor(remaining / (24 * 60 * 60 * 1000));
  const hours = Math.floor((remaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000));
  const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
};

/**
 * Alias for getStoredUser for convenience
 */
export const getUser = (): User | null => {
  return getStoredUser();
};
