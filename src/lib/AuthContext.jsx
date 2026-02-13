import React, { useState } from 'react';
import { AuthContext } from './auth-context';
import { loginDemoUser, signupDemoUser } from './demoDataStore';

const readStoredUser = () => {
  try {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    localStorage.removeItem('user');
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const storedToken = localStorage.getItem('authToken');
  const [user, setUser] = useState(() => (storedToken ? readStoredUser() : null));
  const [token, setToken] = useState(storedToken);
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  const persistSession = (payload) => {
    const profile = payload.user;
    setUser(profile);
    setToken(payload.token);
    localStorage.setItem('user', JSON.stringify(profile));
    localStorage.setItem('authToken', payload.token);
    return profile;
  };

  const login = async (email, password) => {
    setIsAuthLoading(true);
    try {
      const result = loginDemoUser(email, password);
      if (!result.success || !result.payload) {
        return { success: false, message: result.message || 'Invalid email or password' };
      }

      const profile = persistSession(result.payload);
      return { success: true, user: profile };
    } catch (error) {
      return {
        success: false,
        message: error?.message || 'Unable to login in demo mode.',
      };
    } finally {
      setIsAuthLoading(false);
    }
  };

  const signup = async ({ name, email, password, mobileNumber, role }) => {
    setIsAuthLoading(true);
    try {
      const result = signupDemoUser({
        name,
        email,
        password,
        mobileNumber,
        role,
      });

      if (!result.success || !result.payload) {
        return { success: false, message: result.message || 'Signup failed' };
      }

      const profile = persistSession(result.payload);
      return { success: true, user: profile };
    } catch (error) {
      return {
        success: false,
        message: error?.message || 'Unable to sign up in demo mode.',
      };
    } finally {
      setIsAuthLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('authToken');
  };

  const updateUserProfile = (updates) => {
    setUser((currentUser) => {
      if (!currentUser) {
        return currentUser;
      }

      const nextUser = {
        ...currentUser,
        ...updates,
      };

      localStorage.setItem('user', JSON.stringify(nextUser));
      return nextUser;
    });
  };

  const value = {
    user,
    token,
    isAuthenticated: !!user && !!token,
    isAuthLoading,
    login,
    signup,
    updateUserProfile,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

