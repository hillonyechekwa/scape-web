// Utility functions for authentication

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  try {
    // Check in localStorage for auth state
    const authState = localStorage.getItem('auth-storage');
    if (authState) {
      const parsed = JSON.parse(authState);
      return parsed.state?.isLoggedIn === true;
    }
    return false;
  } catch (error) {
    console.error('Error checking authentication:', error);
    return false;
  }
};

/**
 * Get current user ID
 */
export const getCurrentUserId = (): string | null => {
  if (typeof window === 'undefined') return null;
  
  try {
    const authState = localStorage.getItem('auth-storage');
    if (authState) {
      const parsed = JSON.parse(authState);
      return parsed.state?.userId || null;
    }
    return null;
  } catch (error) {
    console.error('Error getting user ID:', error);
    return null;
  }
};

/**
 * Get current user profile from storage
 */
export const getCurrentUserProfile = (): any | null => {
  if (typeof window === 'undefined') return null;
  
  try {
    const userProfile = localStorage.getItem('user-profile-storage');
    if (userProfile) {
      const parsed = JSON.parse(userProfile);
      return parsed.state?.profile || null;
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

/**
 * Clear all auth data (for logout)
 */
export const clearAuthData = (): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem('auth-storage');
    localStorage.removeItem('user-profile-storage');
  } catch (error) {
    console.error('Error clearing auth data:', error);
  }
};

/**
 * Validate email format
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate password strength
 */
export const validatePasswordStrength = (password: string): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[@$!%*?&#]/.test(password)) {
    errors.push('Password must contain at least one special character (@$!%*?&#)');
  }
  
  return {
    isValid: errors.length === 0,
    errors,
  };
};