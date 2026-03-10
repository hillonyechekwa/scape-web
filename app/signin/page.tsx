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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { Alert, AlertDescription } from "@/src/components/ui/alert";
import {
  Mail,
  Lock,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "@/src/hooks/useAuth";
import { LoginSchema } from "@/src/models/core/user";

export default function SignIn() {
  const router = useRouter();
  const { login, isLoading } = useAuth();

  const [activeTab, setActiveTab] = useState("student");
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      const credentials = LoginSchema.parse({
        email: formData.email,
        password: formData.password,
      });

      await login(credentials);
      
      setShowSuccess(true);
      setTimeout(() => {
        if (activeTab === "student") {
          router.push("/dashboard");
        } else {
          router.push("/school-dashboard");
        }
      }, 1500);

    } catch (error) {
      console.error('Login error:', error);
      if (error instanceof Error) {
        setError(error.message);
      } else if (typeof error === 'object' && error !== null && 'errors' in error) {
        const zodError = error as { errors: { message: string }[] };
        setError(zodError.errors[0]?.message || 'Validation failed');
      } else {
        setError('Login failed. Please check your credentials.');
      }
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
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Welcome Back</h1>
        <p className="text-lg text-slate-600">
          Sign in to your account to continue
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

        {/* Student Sign In */}
        <TabsContent value="student" className="mt-6">
          <Card className="border-slate-200 bg-white shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-blue-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-slate-800 bg-white">
                Student Login
              </CardTitle>
              <CardDescription className="text-gray-800">
                Access your learning dashboard and career guidance
              </CardDescription>
            </CardHeader>
            <CardContent>
              {showSuccess && (
                <Alert className="mb-6 bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Sign in successful! Redirecting to dashboard...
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
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="student-password"
                      className="text-slate-700"
                    >
                      Password
                    </Label>
                    <Link
                      href="#"
                      className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold"
                    >
                      Forgot?
                    </Link>
                  </div>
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
                      Signing in...
                    </div>
                  ) : (
                    "Sign In as Student"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-slate-600">
                Don't have an account?{" "}
                <Link
                  href="/"
                  className="text-indigo-600 hover:text-indigo-700 font-semibold"
                >
                  Sign up here
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* School Sign In */}
        <TabsContent value="school" className="mt-6">
          <Card className="border-slate-200 bg-white shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-teal-600" />
                </div>
              </div>
              <CardTitle className="text-2xl text-slate-800 bg-white">
                School Login
              </CardTitle>
              <CardDescription className="text-gray-800">
                Access your school administration dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              {showSuccess && (
                <Alert className="mb-6 bg-green-50 border-green-200">
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Sign in successful! Redirecting...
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
                  <Label htmlFor="school-email" className="text-slate-700">
                    Email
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
                  <div className="flex items-center justify-between">
                    <Label htmlFor="school-password" className="text-slate-700">
                      Password
                    </Label>
                    <Link
                      href="#"
                      className="text-sm text-indigo-600 hover:text-indigo-700 font-semibold"
                    >
                      Forgot?
                    </Link>
                  </div>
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
                      Signing in...
                    </div>
                  ) : (
                    "Sign In as School"
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center text-sm text-slate-600">
                Don't have an account?{" "}
                <Link
                  href="/"
                  className="text-indigo-600 hover:text-indigo-700 font-semibold"
                >
                  Sign up here
                </Link>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}