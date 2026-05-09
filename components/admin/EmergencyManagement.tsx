'use client';

import { useEffect, useState } from 'react';
import React from 'react';
import { getToken } from '@/lib/persistentSession';

interface Emergency {
  _id: string;
  type: string;
  description: string;
  location: string;
  severity: string;
  status: string;
  createdAt: string;
  student?: {
    name: string;
    studentId: string;
    email: string;
  };
  contactedStaff?: string;
}

interface PaginationState {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export default function EmergencyManagement() {
  const [emergencies, setEmergencies] = useState<Emergency[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });

  useEffect(() => {
    fetchEmergencies();
  }, [pagination.page, statusFilter]);

  const fetchEmergencies = async () => {
    try {
      const query = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(statusFilter && { status: statusFilter }),
      });

      const response = await fetch(`/api/admin/emergencies?${query}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch emergencies');

      const data = await response.json();
      setEmergencies(data.data);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error fetching emergencies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (emergencyId: string, newStatus: string) => {
    try {
      const response = await fetch('/api/admin/emergencies', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          emergencyId,
          status: newStatus,
        }),
      });

      if (response.ok) {
        fetchEmergencies();
      }
    } catch (error) {
      console.error('Error updating emergency:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reported':
        return 'bg-red-100 text-red-800';
      case 'acknowledged':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'text-red-600 font-bold';
      case 'high':
        return 'text-red-500 font-semibold';
      case 'medium':
        return 'text-orange-500';
      case 'low':
        return 'text-blue-500';
      default:
        return 'text-gray-500';
    }
  };

  const getTypeEmoji = (type: string) => {
    switch (type) {
      case 'harassment':
        return '👤';
      case 'medical':
        return '🏥';
      case 'safety':
        return '🚨';
      default:
        return '⚠️';
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading emergencies...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">🚨 Emergency Reports</h2>

        {/* Filters */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPagination({ ...pagination, page: 1 });
            }}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500"
          >
            <option value="">All Status</option>
            <option value="reported">Reported</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <div className="text-red-600 font-bold text-2xl">
              {emergencies.filter((e) => e.status === 'reported').length}
            </div>
            <div className="text-sm text-gray-600">Reported</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <div className="text-yellow-600 font-bold text-2xl">
              {emergencies.filter((e) => e.status === 'acknowledged').length}
            </div>
            <div className="text-sm text-gray-600">Acknowledged</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="text-green-600 font-bold text-2xl">
              {emergencies.filter((e) => e.status === 'resolved').length}
            </div>
            <div className="text-sm text-gray-600">Resolved</div>
          </div>
        </div>

        {/* Emergencies Table */}
        <div className="bg-white rounded-lg border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900 w-8">
                  
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {emergencies.map((emergency) => (
                <React.Fragment key={emergency._id}>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => setExpandedId(expandedId === emergency._id ? null : emergency._id)}
                        className="text-lg hover:opacity-70"
                      >
                        {expandedId === emergency._id ? '▼' : '▶'}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{getTypeEmoji(emergency.type)}</span>
                        <span className="capitalize font-medium">{emergency.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div>
                        <div className="font-medium">{emergency.student?.name}</div>
                        <div className="text-gray-500 text-xs">{emergency.student?.studentId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {emergency.location || 'Not specified'}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`capitalize font-medium ${getSeverityColor(emergency.severity)}`}>
                        {emergency.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusColor(emergency.status)}`}>
                        {emergency.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(emergency.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {emergency.status !== 'resolved' && (
                        <select
                          value={emergency.status}
                          onChange={(e) => handleStatusUpdate(emergency._id, e.target.value)}
                          className="px-2 py-1 border border-gray-300 rounded text-xs"
                        >
                          <option value="reported">Reported</option>
                          <option value="acknowledged">Acknowledge</option>
                          <option value="resolved">Resolve</option>
                        </select>
                      )}
                    </td>
                  </tr>

                  {/* Expanded Details Row */}
                  {expandedId === emergency._id && (
                    <tr className="bg-blue-50 border-b">
                      <td colSpan={8} className="px-6 py-6">
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">📋 Issue Description</h4>
                            <p className="text-gray-700 bg-white p-4 rounded border border-gray-200">
                              {emergency.description}
                            </p>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2">👤 Student Contact</h4>
                              <div className="bg-white p-4 rounded border border-gray-200 space-y-2">
                                <p className="text-sm"><span className="font-medium">Name:</span> {emergency.student?.name}</p>
                                <p className="text-sm"><span className="font-medium">ID:</span> {emergency.student?.studentId}</p>
                                <p className="text-sm"><span className="font-medium">Email:</span> {emergency.student?.email}</p>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2">📍 Location Details</h4>
                              <div className="bg-white p-4 rounded border border-gray-200 space-y-2">
                                <p className="text-sm"><span className="font-medium">Location:</span> {emergency.location || 'Not specified'}</p>
                                <p className="text-sm"><span className="font-medium">Type:</span> <span className="capitalize">{emergency.type}</span></p>
                                <p className="text-sm"><span className="font-medium">Severity:</span> <span className={getSeverityColor(emergency.severity)}>{emergency.severity}</span></p>
                              </div>
                            </div>
                          </div>

                          {emergency.contactedStaff && (
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2">✓ Handled By</h4>
                              <p className="text-sm text-gray-700 bg-white p-4 rounded border border-gray-200">
                                {emergency.contactedStaff}
                              </p>
                            </div>
                          )}

                          <div className="flex justify-end pt-2">
                            <button
                              onClick={() => setExpandedId(null)}
                              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition text-sm"
                            >
                              Close Details
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-gray-600">
            Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
            {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
            {pagination.total} emergencies
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
              disabled={pagination.page === 1}
              className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
              disabled={pagination.page === pagination.pages}
              className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
