"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminSetupPage() {
  const [demoCreated, setDemoCreated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const createAdminUser = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/auth/seed-admin", {
        method: "POST",
      });

      if (!response.ok) {
        const data = await response.json();
        if (response.status === 200) {
          setSuccess("Admin user already exists!");
        } else {
          throw new Error(data.message || "Failed to create admin user");
        }
      } else {
        const data = await response.json();
        setSuccess("Admin user created successfully!");
        setDemoCreated(true);
      }
    } catch (err: any) {
      setError(err.message || "Failed to create admin user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Admin Panel Setup</h1>
          <p className="text-gray-600 mt-2">Get started with your admin account</p>
        </div>

        <div className="space-y-6">
          {/* Create Admin User */}
          <div className="border-2 border-blue-200 rounded-lg p-6 bg-blue-50">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Step 1: Create Admin User</h2>
            <p className="text-gray-600 mb-4">
              Click the button below to automatically create an admin user account. This creates a user with admin role in the same login system.
            </p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded mb-4">
                ✓ {success}
              </div>
            )}

            <button
              onClick={createAdminUser}
              disabled={loading}
              className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? "Creating Admin User..." : "Create Admin User"}
            </button>

            {(demoCreated || success) && (
              <div className="mt-4 p-4 bg-white border border-blue-200 rounded">
                <p className="text-sm text-gray-700 font-semibold mb-2">✓ Admin Credentials:</p>
                <p className="text-sm text-gray-600">Student ID: <span className="font-mono bg-gray-100 px-2 py-1 rounded">ADMIN001</span></p>
                <p className="text-sm text-gray-600">Password: <span className="font-mono bg-gray-100 px-2 py-1 rounded">admin123</span></p>
              </div>
            )}
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">THEN</span>
            </div>
          </div>

          {/* Login as Admin */}
          <div className="border-2 border-purple-200 rounded-lg p-6 bg-purple-50">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Step 2: Login as Admin</h2>
            <p className="text-gray-600 mb-4">
              Go to the login page and enter the admin credentials created in Step 1. You'll be automatically redirected to the admin dashboard.
            </p>
            <Link
              href="/login"
              className="block w-full bg-purple-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-purple-600 transition text-center"
            >
              Go to Login Page
            </Link>
          </div>
        </div>

        {/* Information Section */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="font-semibold text-gray-800 mb-3">🎯 Admin Panel Features:</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✓ View all complaints submitted by students</li>
            <li>✓ Filter complaints by status, priority, and category</li>
            <li>✓ Update complaint status and priority</li>
            <li>✓ View detailed complaint information</li>
            <li>✓ Delete complaints if needed</li>
            <li>✓ Track complaint management metrics</li>
          </ul>
        </div>

        {/* Quick Start Section */}
        <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
          <h3 className="font-semibold text-gray-800 mb-2">⚡ Quick Start:</h3>
          <ol className="space-y-1 text-sm text-gray-700">
            <li><strong>1.</strong> Click "Create Admin User" button above</li>
            <li><strong>2.</strong> Click "Go to Login Page"</li>
            <li><strong>3.</strong> Enter Student ID: <span className="font-mono">ADMIN001</span></li>
            <li><strong>4.</strong> Enter Password: <span className="font-mono">admin123</span></li>
            <li><strong>5.</strong> Access the admin dashboard!</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
