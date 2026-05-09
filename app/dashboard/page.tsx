'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getToken, clearAuth, getStoredUser } from '@/lib/persistentSession';
import EmergencyButton from '@/components/EmergencyButton';
import NotificationsPanel from '@/components/NotificationsPanel';
import HeatmapDashboard from '@/components/HeatmapDashboard';

interface Complaint {
  _id: string;
  title: string;
  category: string;
  description: string;
  priority: string;
  status: string;
  createdAt: string;
  attachment?: {
    filename: string;
    size: number;
  };
}

export default function DashboardPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'complaints' | 'heatmap'>('complaints');
  const router = useRouter();
  const user = getStoredUser();
  const userId = user?._id || '';

  // Calculate statistics
  const stats = {
    academic: complaints.filter(c => c.category === 'academic').length,
    hostel: complaints.filter(c => c.category === 'hostel').length,
    canteen: complaints.filter(c => c.category === 'canteen').length,
    other: complaints.filter(c => c.category === 'other').length,
  };

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const token = getToken();
        if (!token) {
          router.push('/login');
          return;
        }

        const response = await fetch('/api/complaints', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch complaints');
        }

        const data = await response.json();
        setComplaints(data.data || []);
      } catch (err) {
        setError('Failed to load complaints');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, [router]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in-progress':
        return 'bg-purple-100 text-purple-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      case 'closed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low':
        return 'text-blue-600';
      case 'medium':
        return 'text-orange-600';
      case 'high':
        return 'text-red-600';
      case 'urgent':
        return 'text-red-800 font-bold';
      default:
        return 'text-gray-600';
    }
  };

  const handleLogout = () => {
    clearAuth();
    router.push('/');
  };

  return (
    <div 
      className="min-h-screen"
      style={{
        backgroundImage: 'url(/pic.png)',
        backgroundSize: '100% 100%',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'scroll'
      }}
    >
      {/* Navbar */}
      <nav className="sticky top-0 z-40 bg-white border-b border-zinc-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo and Title */}
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-blue-600 flex items-center justify-center bg-white">
              <Image
                src="/invertis.png"
                alt="Invertis Logo"
                width={40}
                height={50}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Complaint Portal</h1>
              <p className="text-xs text-gray-500">Invertis University</p>
            </div>
          </Link>

          {/* Center - Welcome Message */}
          {user && (
            <div className="text-center">
              <p className="text-sm font-medium text-gray-700">Welcome, {user.name}!</p>
              <p className="text-xs text-gray-500">{user.studentId}</p>
            </div>
          )}

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {userId && <NotificationsPanel userId={userId} />}
            <Link
              href="/complaint"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm font-medium"
            >
              + New Complaint
            </Link>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Tab Navigation */}
        <div className="mb-8 bg-white rounded-lg shadow-lg border-b">
          <div className="flex gap-4 px-6 py-4">
            <button
              onClick={() => setActiveTab('complaints')}
              className={`px-6 py-3 font-bold text-lg transition rounded-t-lg ${
                activeTab === 'complaints'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800 bg-gray-50'
              }`}
            >
              📋 My Complaints
            </button>
            <button
              onClick={() => setActiveTab('heatmap')}
              className={`px-6 py-3 font-bold text-lg transition rounded-t-lg ${
                activeTab === 'heatmap'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800 bg-gray-50'
              }`}
            >
              🔥 Dashboard Heatmap
            </button>
          </div>
        </div>

        {/* Complaints Tab */}
        {activeTab === 'complaints' && (
          <>
            {/* Welcome Section */}
            <div className="mb-8 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg shadow-lg p-8 border-l-4 border-blue-600">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">📌 Your Complaints</h2>
              <p className="text-gray-700 text-lg">Track and manage all your submitted complaints here</p>
            </div>

            {/* Refresh Button */}
            <div className="mb-6">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 transition text-sm font-bold shadow-md"
              >
                🔄 Refresh
              </button>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {/* Academic Issue */}
              <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-blue-600 hover:shadow-xl transition transform hover:scale-105">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Academic Issue</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stats.academic}</p>
                  </div>
                  <div className="text-4xl text-blue-600">📚</div>
                </div>
              </div>

          {/* Hostel Issue */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-purple-600 hover:shadow-xl transition transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Hostel Issue</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.hostel}</p>
              </div>
              <div className="text-4xl text-purple-600">🏠</div>
            </div>
          </div>

          {/* Canteen Issue */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-orange-500 hover:shadow-xl transition transform hover:scale-105">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Canteen Issue</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.canteen}</p>
              </div>
              <div className="text-4xl text-orange-500">🍽️</div>
            </div>
          </div>

          {/* Other Issue */}
          <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Other Issue</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stats.other}</p>
              </div>
              <div className="text-4xl text-green-600">⚙️</div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
            <p className="mt-4 text-gray-600">Loading your complaints...</p>
          </div>
        )}

        {/* Complaints List */}
        {!loading && complaints.length === 0 && (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center border-2 border-dashed border-gray-300">
            <p className="text-gray-600 text-lg mb-4">No complaints filed yet</p>
            <Link
              href="/complaint"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-bold shadow-md"
            >
              📝 File Your First Complaint
            </Link>
          </div>
        )}

        {!loading && complaints.length > 0 && (
          <div className="space-y-4">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-gray-200">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
                <h3 className="text-white font-bold text-lg">📋 Your Submitted Complaints</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-100 border-b-2 border-gray-300">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Title</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Category</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Priority</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Date</th>
                      <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Attachment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map((complaint) => (
                      <tr key={complaint._id} className="border-b hover:bg-blue-50 transition">
                        <td className="px-6 py-4">
                          <p className="font-bold text-gray-900 truncate">{complaint.title}</p>
                          <p className="text-sm text-gray-600 truncate mt-1">{complaint.description.substring(0, 50)}...</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 capitalize font-semibold">{complaint.category}</td>
                        <td className={`px-6 py-4 text-sm font-bold ${getPriorityColor(complaint.priority)} capitalize`}>
                          {complaint.priority}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-block px-3 py-1 text-sm rounded-full font-bold ${getStatusColor(complaint.status)} capitalize`}>
                            {complaint.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700 font-semibold">
                          {new Date(complaint.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          {complaint.attachment ? (
                            <span className="text-green-600 font-bold">📎 {complaint.attachment.filename}</span>
                          ) : (
                            <span className="text-gray-400 font-semibold">-</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
          </>
        )}

        {/* Heatmap Tab */}
        {activeTab === 'heatmap' && (
          <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-gray-200">
            <div className="mb-6 bg-gradient-to-r from-red-50 to-red-100 rounded-lg p-6 border-l-4 border-red-600">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">🔥 Analytics Dashboard</h2>
              <p className="text-gray-700">View comprehensive statistics and insights about all complaints</p>
            </div>
            <HeatmapDashboard />
          </div>
        )}
      </div>

      {/* Emergency Button */}
      {userId && <EmergencyButton userId={userId} />}
    </div>
  );



  
}
