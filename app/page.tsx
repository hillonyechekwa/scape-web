"use client";

import type React from "react";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs";
import { Alert, AlertDescription } from "@/src/components/ui/alert";
import {
  Mail,
  Lock,
  User,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "@/src/hooks/useAuth";
import { CreateUserSchema } from "@/src/models/core/user";

export default function SignUpPage() {
  const router = useRouter();
  const { register, isLoading } = useAuth();
  
  const [activeTab, setActiveTab] = useState("student");
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    grade: "Grade 10", // Default grade for students
    schoolName: "", // For school registration
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError(null);
  };

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      // Validate form data
      const userData = CreateUserSchema.parse({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        userType: 'student' as const,
        grade: formData.grade,
        preferences: {
          notifications: true,
          soundEffects: false,
          theme: "light" as const,
          language: "en",
          timezone: "Africa/Lagos",
          notificationSettings: {
            email: true,
            push: true,
            sms: false,
          },
        },
        metadata: {
          registrationSource: "web",
        },
      });

      // Register user with localStorage
      await register(userData, {
        classLevel: 'JSS1', // Default class level
        firstName: formData.name.split(' ')[0] || '',
        lastName: formData.name.split(' ').slice(1).join(' ') || formData.name,
        studentId: `STU${Date.now()}`,
        admissionDate: new Date(),
        status: 'active' as const,
      });

      setShowSuccess(true);
      
      // Redirect to career assessment after successful registration
      setTimeout(() => {
        router.push("/career-assessment");
      }, 1500);

    } catch (error) {
      console.error('Registration error:', error);
      if (error instanceof Error) {
        setError(error.message);
      } else if (typeof error === 'object' && error !== null && 'errors' in error) {
        // Zod validation errors
        const zodError = error as { errors: { message: string }[] };
        setError(zodError.errors[0]?.message || 'Validation failed');
      } else {
        setError('Registration failed. Please try again.');
      }
    }
  };

  const handleSchoolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      // Validate form data for school
      const userData = CreateUserSchema.parse({
        name: formData.schoolName,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
        userType: 'school_admin' as const,
        grade: '', // Not applicable for schools
        preferences: {
          notifications: true,
          soundEffects: false,
          theme: "light" as const,
          language: "en",
          timezone: "Africa/Lagos",
          notificationSettings: {
            email: true,
            push: true,
            sms: false,
          },
        },
        metadata: {
          registrationSource: "web",
        },
      });

      // Register school admin
      await register(userData);

      setShowSuccess(true);
      
      // Redirect to school dashboard
      setTimeout(() => {
        router.push("/school-dashboard");
      }, 1500);

    } catch (error) {
      console.error('School registration error:', error);
      if (error instanceof Error) {
        setError(error.message);
      } else if (typeof error === 'object' && error !== null && 'errors' in error) {
        const zodError = error as { errors: { message: string }[] };
        setError(zodError.errors[0]?.message || 'Validation failed');
      } else {
        setError('Registration failed. Please try again.');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    if (activeTab === "student") {
      handleStudentSubmit(e);
    } else {
      handleSchoolSubmit(e);
    }
  };

  return (
    <div className="min-h-screen bg-teal-50 flex flex-col items-center justify-center px-4 py-8">
      {/* Logo and Header */}
      <div className="mb-4 text-center">
        <div className="w-72 h-24 rounded-lg flex items-center justify-center overflow-hidden mb-4">
          <img
            src="./navlogo.png" 
            alt="EarlyScape Logo"
            className="w-full h-full"
          />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Join EarlyScape</h1>
        <p className="text-lg text-slate-600">
          Create your account to start your journey
        </p>
      </div>

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full max-w-md mb-6"
      >
        <TabsList className="grid w-full grid-cols-2 gap-3 bg-teal-50">
          <TabsTrigger
            value="student"
            className="flex items-center gap-2 bg-gray-500 text-white data-[state=active]:bg-blue-600"
          >
            <BookOpen className="w-4 h-4 text-gray-200" />
            <span className="hidden sm:inline text-gray-200">Student</span>
          </TabsTrigger>
          <TabsTrigger 
            value="school" 
            className="flex items-center gap-2 bg-gray-500 text-white data-[state=active]:bg-teal-600"
          >
            <Building2 className="w-4 h-4 text-gray-200" />
            <span className="hidden sm:inline text-gray-200">School</span>
          </TabsTrigger>
        </TabsList>

        {/* Student Sign Up */}
        <TabsContent value="student" className="mt-6">
          <Card className="border-slate-200 bg-white shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-slate-800 bg-white">
                Student Sign Up
              </CardTitle>
              <CardDescription className="text-gray-800">
                Create your account to access learning tools and career guidance
              </CardDescription>
            </CardHeader>
            <CardContent>
              {showSuccess && (
                <Alert className="mb-6 bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Account created successfully! Redirecting to career assessment...
                  </AlertDescription>
                </Alert>
              )}

              {error && (
                <Alert className="mb-6 bg-red-50 border-red-200">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="student-name" className="text-slate-700">
                    Full Name
                  </Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      id="student-name"
                      name="name"
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="pl-10 text-gray-700 border-slate-200 bg-teal-50"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="student-email" className="text-slate-700">
                    Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      id="student-email"
                      name="email"
                      type="email"
                      placeholder="student@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="pl-10 text-gray-700 border-slate-200 bg-teal-50"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="student-grade" className="text-slate-700">
                    Grade Level
                  </Label>
                  <div className="relative">
                    <select
                      id="student-grade"
                      name="grade"
                      value={formData.grade}
                      onChange={(e) => setFormData(prev => ({ ...prev, grade: e.target.value }))}
                      className="w-full pl-3 pr-10 py-2 text-gray-700 border border-slate-200 rounded-md bg-teal-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      disabled={isLoading}
                    >
                      <option value="Grade 7">Grade 7</option>
                      <option value="Grade 8">Grade 8</option>
                      <option value="Grade 9">Grade 9</option>
                      <option value="Grade 10">Grade 10</option>
                      <option value="Grade 11">Grade 11</option>
                      <option value="Grade 12">Grade 12</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="student-password" className="text-slate-700">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      id="student-password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="pl-10 text-gray-700 border-slate-200 bg-teal-50"
                      required
                      minLength={8}
                      disabled={isLoading}
                    />
                  </div>
                  <p className="text-xs text-slate-500">
                    Must be at least 8 characters long
                  </p>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="student-confirm-password"
                    className="text-slate-700"
                  >
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      id="student-confirm-password"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="pl-10 text-gray-700 border-slate-200 bg-teal-50"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full border border-teal-500 bg-teal-500 hover:bg-teal-400 text-white font-semibold py-2 transition-colors"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating account...
                    </div>
                  ) : (
                    "Create Student Account"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-slate-600">
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="text-indigo-600 hover:text-indigo-700 font-semibold"
                >
                  Sign in here
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* School Sign Up */}
        <TabsContent value="school" className="mt-6">
          <Card className="border-slate-200 bg-white shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-teal-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-slate-800 bg-white">
                School Sign Up
              </CardTitle>
              <CardDescription className="text-gray-800">
                Register your school to manage students and track progress
              </CardDescription>
            </CardHeader>
            <CardContent>
              {showSuccess && (
                <Alert className="mb-6 bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    School account created successfully! Redirecting...
                  </AlertDescription>
                </Alert>
              )}

              {error && (
                <Alert className="mb-6 bg-red-50 border-red-200">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    {error}
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="school-name" className="text-slate-700">
                    School Name
                  </Label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      id="school-name"
                      name="schoolName"
                      type="text"
                      placeholder="Your School Name"
                      value={formData.schoolName}
                      onChange={handleInputChange}
                      className="pl-10 text-gray-700 border-slate-200 bg-teal-50"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="school-email" className="text-slate-700">
                    Admin Email
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      id="school-email"
                      name="email"
                      type="email"
                      placeholder="admin@school.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="pl-10 text-gray-700 border-slate-200 bg-teal-50"
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="school-password" className="text-slate-700">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      id="school-password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="pl-10 text-gray-700 border-slate-200 bg-teal-50"
                      required
                      minLength={8}
                      disabled={isLoading}
                    />
                  </div>
                  <p className="text-xs text-slate-500">
                    Must be at least 8 characters long
                  </p>
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="school-confirm-password"
                    className="text-slate-700"
                  >
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
                    <Input
                      id="school-confirm-password"
                      name="confirmPassword"
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="pl-10 text-gray-700 border-slate-200 bg-teal-50" 
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full border border-teal-500 bg-teal-500 hover:bg-teal-400 text-white font-semibold py-2 transition-colors"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating school account...
                    </div>
                  ) : (
                    "Create School Account"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-slate-600">
                Already have an account?{" "}
                <Link
                  href="/signin"
                  className="text-indigo-600 hover:text-indigo-700 font-semibold"
                >
                  Sign in here
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}