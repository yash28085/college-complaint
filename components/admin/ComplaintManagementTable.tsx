"use client";

import { useState } from "react";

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

interface Props {
  complaints: Complaint[];
  loading: boolean;
  onUpdate: (complaintId: string, updates: any) => void;
  onDelete: (complaintId: string) => void;
  pagination: PaginationInfo;
  onPageChange: (page: number) => void;
}

const statusColors = {
  open: "bg-red-100 text-red-800",
  pending: "bg-yellow-100 text-yellow-800",
  "in-progress": "bg-blue-100 text-blue-800",
  resolved: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-800",
};

const priorityColors = {
  low: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  high: "bg-orange-100 text-orange-800",
  urgent: "bg-red-100 text-red-800",
};

export default function ComplaintManagementTable({
  complaints,
  loading,
  onUpdate,
  onDelete,
  pagination,
  onPageChange,
}: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>(null);

  const handleStatusChange = (complaintId: string, newStatus: string) => {
    onUpdate(complaintId, { status: newStatus });
    setEditingId(null);
  };

  const handlePriorityChange = (complaintId: string, newPriority: string) => {
    onUpdate(complaintId, { priority: newPriority });
  };

  const handleSaveEdit = () => {
    if (editingId && editData) {
      onUpdate(editingId, editData);
      setEditingId(null);
      setEditData(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (complaints.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No complaints found</p>
      </div>
    );
  }

  return (
    <div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-100 border-b">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Title</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Student</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Category</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Priority</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => (
              <tr
                key={complaint._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900 truncate">{complaint.title}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(complaint.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-900">{complaint.studentName}</p>
                    <p className="text-sm text-gray-500">{complaint.studentEmail}</p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-gray-700 capitalize">
                    {complaint.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      statusColors[complaint.status]
                    }`}
                  >
                    {complaint.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      priorityColors[complaint.priority]
                    }`}
                  >
                    {complaint.priority}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        setExpandedId(expandedId === complaint._id ? null : complaint._id)
                      }
                      className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm transition"
                    >
                      {expandedId === complaint._id ? "Hide" : "View"}
                    </button>
                    <button
                      onClick={() => {
                        setEditingId(complaint._id);
                        setEditData({ status: complaint.status });
                      }}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 text-sm transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(complaint._id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm transition"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Expanded Row */}
      {expandedId && (
        <div className="border-t bg-gray-50 px-6 py-6">
          {complaints.map(
            (complaint) =>
              complaint._id === expandedId && (
                <div key={complaint._id} className="space-y-4">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                      <p className="text-gray-700">{complaint.description}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Details</h3>
                      <ul className="space-y-1 text-sm text-gray-700">
                        <li>
                          <span className="font-medium">ID:</span> {complaint._id}
                        </li>
                        <li>
                          <span className="font-medium">Created:</span>{" "}
                          {new Date(complaint.createdAt).toLocaleString()}
                        </li>
                        <li>
                          <span className="font-medium">Updated:</span>{" "}
                          {new Date(complaint.updatedAt).toLocaleString()}
                        </li>
                      </ul>
                    </div>
                  </div>

                  {editingId === complaint._id && (
                    <div className="mt-6 border-t pt-6 space-y-4">
                      <h3 className="font-semibold text-gray-900">Update Complaint</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Status
                          </label>
                          <select
                            value={editData?.status || ""}
                            onChange={(e) =>
                              setEditData({ ...editData, status: e.target.value })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          >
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
                            value={editData?.priority || complaint.priority}
                            onChange={(e) =>
                              setEditData({ ...editData, priority: e.target.value })
                            }
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                          >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                            <option value="urgent">Urgent</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleSaveEdit}
                          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(null);
                            setEditData(null);
                          }}
                          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
          )}
        </div>
      )}

      {/* Pagination */}
      <div className="border-t px-6 py-4 flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
          {Math.min(pagination.page * pagination.limit, pagination.total)} of{" "}
          {pagination.total} complaints
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => onPageChange(pagination.page - 1)}
            disabled={pagination.page === 1}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Previous
          </button>
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-3 py-2 rounded transition ${
                page === pagination.page
                  ? "bg-blue-500 text-white"
                  : "border border-gray-300 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => onPageChange(pagination.page + 1)}
            disabled={pagination.page === pagination.pages}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
