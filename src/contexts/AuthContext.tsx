'use client';

import { createContext } from 'react';
import { UserResponse, LoginInput, CreateUserInput } from '../models/core/user';
import { CreateStudentInput } from '../models/core/student';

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