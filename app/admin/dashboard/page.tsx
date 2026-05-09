"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getUser, getToken, clearAuth } from "@/lib/persistentSession";
import AdminNavigation from "@/components/admin/AdminNavigation";
import ComplaintManagementTable from "@/components/admin/ComplaintManagementTable";
import EmergencyManagement from "@/components/admin/EmergencyManagement";
import FeedbackView from "@/components/admin/FeedbackView";
import HeatmapDashboard from "@/components/HeatmapDashboard";

interface Complaint {
  _id: string;
  title: string;
  description: string;
  category: string;
  studentName: string;
  studentEmail: string;
  status: "open" | "pending" | "in-progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  createdAt: string;
  updatedAt: string;
}

interface PaginationInfo {
  total: number;
  page: number;
  pages: number;
  limit: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [admin, setAdmin] = useState<any>(null);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [activeTab, setActiveTab] = useState<'complaints' | 'emergencies' | 'feedback' | 'analytics'>('complaints');
  const [pagination, setPagination] = useState<PaginationInfo>({
    total: 0,
    page: 1,
    pages: 0,
    limit: 10,
  });
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
    category: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Check if user is admin on mount
  useEffect(() => {
    const user = getUser();
    if (!user || user.role !== "admin") {
      router.push("/login");
    } else {
      setAdmin(user);
      setLoading(false);
    }
  }, [router]);

  // Fetch complaints
  const fetchComplaints = async (page = 1) => {
    setLoading(true);
    setError("");

    try {
      const query = new URLSearchParams({
        page: page.toString(),
        limit: pagination.limit.toString(),
        ...(filters.status && { status: filters.status }),
        ...(filters.priority && { priority: filters.priority }),
        ...(filters.category && { category: filters.category }),
      });

      const response = await fetch(`/api/admin/complaints?${query}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          router.push("/login");
          return;
        }
        throw new Error("Failed to fetch complaints");
      }

      const data = await response.json();
      setComplaints(data.complaints);
      setPagination(data.pagination);
    } catch (err: any) {
      setError(err.message || "Failed to fetch complaints");
    } finally {
      setLoading(false);
    }
  };

  // Load complaints on component mount and when filters change
  useEffect(() => {
    if (admin) {
      fetchComplaints(1);
    }
  }, [filters, admin]);

  const handleFilterChange = (name: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleComplaintUpdate = async (complaintId: string, updates: any) => {
    try {
      const response = await fetch(`/api/admin/complaints/${complaintId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error("Failed to update complaint");
      }

      // Refresh complaints list
      await fetchComplaints(pagination.page);
    } catch (err: any) {
      setError(err.message || "Failed to update complaint");
    }
  };

  const handleComplaintDelete = async (complaintId: string) => {
    if (!confirm("Are you sure you want to delete this complaint?")) return;

    try {
      const response = await fetch(`/api/admin/complaints/${complaintId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete complaint");
      }

      // Refresh complaints list
      await fetchComplaints(pagination.page);
    } catch (err: any) {
      setError(err.message || "Failed to delete complaint");
    }
  };

  const handleLogout = async () => {
    clearAuth();
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!admin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <AdminNavigation />

      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-blue-100 mt-1">Welcome back, {admin?.fullName}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="mb-8 flex gap-2 border-b bg-white rounded-lg p-2">
          <button
            onClick={() => setActiveTab('complaints')}
            className={`px-6 py-3 font-semibold rounded transition ${
              activeTab === 'complaints'
                ? 'bg-blue-100 text-blue-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            📋 Complaints
          </button>
          <button
            onClick={() => setActiveTab('emergencies')}
            className={`px-6 py-3 font-semibold rounded transition ${
              activeTab === 'emergencies'
                ? 'bg-red-100 text-red-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            🚨 Emergencies
          </button>
          <button
            onClick={() => setActiveTab('feedback')}
            className={`px-6 py-3 font-semibold rounded transition ${
              activeTab === 'feedback'
                ? 'bg-yellow-100 text-yellow-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            ⭐ Feedback
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-3 font-semibold rounded transition ${
              activeTab === 'analytics'
                ? 'bg-purple-100 text-purple-700'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            📊 Analytics
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Complaints Tab */}
        {activeTab === 'complaints' && (
          <>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-3xl font-bold text-blue-600">{pagination.total}</div>
                <p className="text-gray-600 mt-2">Total Complaints</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-3xl font-bold text-red-600">
                  {complaints.filter((c) => c.status === "open").length}
                </div>
                <p className="text-gray-600 mt-2">Open Complaints</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-3xl font-bold text-yellow-600">
                  {complaints.filter((c) => c.priority === "urgent").length}
                </div>
                <p className="text-gray-600 mt-2">Urgent Priority</p>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="text-3xl font-bold text-green-600">
                  {complaints.filter((c) => c.status === "resolved").length}
                </div>
                <p className="text-gray-600 mt-2">Resolved</p>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6 mb-8">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">Filters</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange("status", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="">All Status</option>
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select
                value={filters.priority}
                onChange={(e) => handleFilterChange("priority", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="">All Priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange("category", e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              >
                <option value="">All Categories</option>
                <option value="academic">Academic</option>
                <option value="infrastructure">Infrastructure</option>
                <option value="faculty">Faculty</option>
                <option value="fees">Fees</option>
                <option value="canteen">Canteen</option>
                <option value="hostel">Hostel</option>
                <option value="facilities">Facilities</option>
                <option value="other">Other</option>
              </select>
            </div>
              </div>
            </div>

            {/* Complaints Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <ComplaintManagementTable
                complaints={complaints}
                loading={loading}
                onUpdate={handleComplaintUpdate}
                onDelete={handleComplaintDelete}
                pagination={pagination}
                onPageChange={(page) => fetchComplaints(page)}
              />
            </div>
          </>
        )}

        {/* Emergencies Tab */}
        {activeTab === 'emergencies' && (
          <EmergencyManagement />
        )}

        {/* Feedback Tab */}
        {activeTab === 'feedback' && (
          <FeedbackView />
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <div className="bg-white rounded-lg shadow p-8">
            <HeatmapDashboard />
          </div>
        )}
      </main>
    </div>
  );
}
