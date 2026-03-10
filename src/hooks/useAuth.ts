"use client";

import { useContext } from "react";
import { AuthContext } from "../providers/AuthProvider";

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return ctx;
};













// "use client";

// import { useState, useEffect, createContext, useContext, ReactNode, createElement } from 'react';
// import { AuthService } from '@/src/services/authService';
// import { UserResponse, CreateUserInput, LoginInput } from '@/src/models/core/user';
// import { CreateStudentInput } from '@/src/models/core/student';

// interface AuthContextType {
//   user: UserResponse | null;
//   isLoading: boolean;
//   isAuthenticated: boolean;
//   login: (credentials: LoginInput) => Promise<void>;
//   register: (userData: CreateUserInput, studentData?: Partial<CreateStudentInput>) => Promise<void>;
//   logout: () => void;
//   updateProfile: (updates: Partial<UserResponse>) => Promise<void>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const useAuth = (): AuthContextType => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// interface AuthProviderProps {
//   children: ReactNode;
// }

// export const AuthProvider = ({ children }: AuthProviderProps) => {
//   const [user, setUser] = useState<UserResponse | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     // Check for existing session on mount
//     const currentUser = AuthService.getCurrentUser();
//     setUser(currentUser);
//     setIsLoading(false);
//   }, []);

//   const login = async (credentials: LoginInput) => {
//     setIsLoading(true);
//     try {
//       const userData = await AuthService.login(credentials);
//       setUser(userData);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const register = async (userData: CreateUserInput, studentData?: Partial<CreateStudentInput>) => {
//     setIsLoading(true);
//     try {
//       const { user: newUser } = await AuthService.register(userData, studentData);
//       setUser(newUser);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const logout = () => {
//     AuthService.logout();
//     setUser(null);
//   };

//   const updateProfile = async (updates: Partial<UserResponse>) => {
//     if (!user) throw new Error('Not authenticated');
    
//     const updatedUser = await AuthService.updateProfile(user._id, updates);
//     setUser(updatedUser);
//   };

//   const value: AuthContextType = {
//     user,
//     isLoading,
//     isAuthenticated: !!user,
//     login,
//     register,
//     logout,
//     updateProfile,
//   };

//   // Fixed: Using createElement instead of JSX for .ts files
//   return createElement(AuthContext.Provider, { value }, children);
// };