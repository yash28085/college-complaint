"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { saveToken, getUser } from "@/lib/persistentSession";

interface Admin {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: string;
  permissions: string[];
}

interface AdminAuthContextType {
  admin: Admin | null;
  loading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string, confirmPassword: string, fullName: string) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

export function useAdminAuth(): AdminAuthContextType {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Check if admin is already logged in on component mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = getUser();
        if (user && user.role === "admin") {
          setAdmin({
            id: user._id,
            username: user.studentId,
            email: user.email,
            fullName: user.name,
            role: user.role,
            permissions: [],
          });
        }
      } catch (err: any) {
        console.error("Auth check error:", err);
      }
    };

    checkAuth();
  }, []);

  const login = async (username: string, password: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Login failed");
      }

      const data = await response.json();
      const { admin: adminData, token } = data;

      // Use persistent session to store token and user data
      const userData = {
        _id: adminData.id,
        name: adminData.fullName,
        email: adminData.email,
        studentId: adminData.username,
        role: "admin" as const,
      };
      saveToken(token, userData);

      setAdmin(adminData);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(err.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signup = async (
    username: string,
    email: string,
    password: string,
    confirmPassword: string,
    fullName: string
  ) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          email,
          password,
          confirmPassword,
          fullName,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Signup failed");
      }

      const data = await response.json();
      const { admin: adminData, token } = data;

      // Use persistent session to store token and user data
      const userData = {
        _id: adminData.id,
        name: adminData.fullName,
        email: adminData.email,
        studentId: adminData.username,
        role: "admin" as const,
      };
      saveToken(token, userData);

      setAdmin(adminData);
      router.push("/admin/dashboard");
    } catch (err: any) {
      setError(err.message || "Signup failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);

    try {
      await fetch("/api/admin/logout", {
        method: "POST",
      });

      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_token_expiry");
      localStorage.removeItem("auth_user");

      setAdmin(null);
      router.push("/admin/login");
    } catch (err: any) {
      setError(err.message || "Logout failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    admin,
    loading,
    error,
    login,
    signup,
    logout,
    isAuthenticated: !!admin,
  };
}
