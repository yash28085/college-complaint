'use client';

import { useEffect, useState } from 'react';
import { getToken } from '@/lib/persistentSession';

interface Feedback {
  _id: string;
  rating: number;
  comment: string;
  wouldRecommend: boolean;
  createdAt: string;
  student?: {
    name: string;
    studentId: string;
    email: string;
  };
  complaint?: {
    title: string;
    category: string;
  };
}

interface PaginationState {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface Stats {
  totalFeedback: number;
  avgRating: string | number;
  recommendationRate: string | number;
}

export default function FeedbackView() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalFeedback: 0,
    avgRating: 0,
    recommendationRate: 0,
  });
  const [loading, setLoading] = useState(true);
  const [complaintFilter, setComplaintFilter] = useState('');
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });

  useEffect(() => {
    fetchFeedback();
  }, [pagination.page, complaintFilter]);

  const fetchFeedback = async () => {
    try {
      const query = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(complaintFilter && { complaintId: complaintFilter }),
      });

      const response = await fetch(`/api/admin/feedback?${query}`, {
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      if (!response.ok) throw new Error('Failed to fetch feedback');

      const data = await response.json();
      setFeedbacks(data.data);
      setStats(data.stats);
      setPagination(data.pagination);
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className="text-lg">
        {i < rating ? '⭐' : '☆'}
      </span>
    ));
  };

  if (loading) {
    return <div className="text-center py-8">Loading feedback...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">⭐ Student Feedback</h2>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="text-blue-600 font-bold text-2xl">{stats.totalFeedback}</div>
            <div className="text-sm text-gray-600">Total Feedback</div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <div className="text-yellow-600 font-bold text-2xl">{stats.avgRating}</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="text-green-600 font-bold text-2xl">{stats.recommendationRate}%</div>
            <div className="text-sm text-gray-600">Would Recommend</div>
          </div>
        </div>

        {/* Feedback List */}
        <div className="space-y-4">
          {feedbacks.length === 0 ? (
            <div className="bg-gray-50 p-8 rounded-lg text-center text-gray-500">
              No feedback yet
            </div>
          ) : (
            feedbacks.map((feedback) => (
              <div
                key={feedback._id}
                className="bg-white rounded-lg border p-6 hover:shadow-md transition"
              >
                <div className="grid grid-cols-3 gap-6">
                  {/* Left - Complaint Info */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Complaint</h3>
                    <p className="text-sm font-medium text-blue-600 mb-1">
                      {feedback.complaint?.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {feedback.complaint?.category}
                    </p>
                  </div>

                  {/* Center - Student Info */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Student</h3>
                    <p className="text-sm font-medium">{feedback.student?.name}</p>
                    <p className="text-xs text-gray-500">{feedback.student?.studentId}</p>
                  </div>

                  {/* Right - Rating */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Rating</h3>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">{renderStars(feedback.rating)}</div>
                      <span className="text-sm font-medium text-gray-600">
                        {feedback.rating}/5
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      {feedback.wouldRecommend ? '✅ Would Recommend' : '❌ Would Not Recommend'}
                    </p>
                  </div>
                </div>

                {/* Comment */}
                {feedback.comment && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-sm text-gray-700">"{feedback.comment}"</p>
                  </div>
                )}

                {/* Date */}
                <div className="mt-4 text-xs text-gray-500">
                  {new Date(feedback.createdAt).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        {feedbacks.length > 0 && (
          <div className="flex items-center justify-between mt-6">
            <p className="text-sm text-gray-600">
              Showing {(pagination.page - 1) * pagination.limit + 1} to{' '}
              {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
              {pagination.total} feedback entries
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
        )}
      </div>
    </div>
  );
}
