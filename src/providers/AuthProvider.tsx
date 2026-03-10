"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { AuthService } from "../services/authService";
import { UserResponse, CreateUserInput, LoginInput } from "../models/core/user";
import { CreateStudentInput } from "../models/core/student";

export interface AuthContextType {
  user: UserResponse | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginInput) => Promise<void>;
  register: (userData: CreateUserInput, studentData?: Partial<CreateStudentInput>) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<UserResponse>) => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = AuthService.getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginInput) => {
    setIsLoading(true);
    try {
      const userData = await AuthService.login(credentials);
      setUser(userData);
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: CreateUserInput, studentData?: Partial<CreateStudentInput>) => {
    setIsLoading(true);
    try {
      const { user: newUser } = await AuthService.register(userData, studentData);
      setUser(newUser);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    AuthService.logout();
    setUser(null);
  };

  const updateProfile = async (updates: Partial<UserResponse>) => {
    if (!user) throw new Error("Not authenticated");

    const updated = await AuthService.updateProfile(user._id, updates);
    setUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
