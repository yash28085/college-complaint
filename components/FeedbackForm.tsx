'use client';

import { useState } from 'react';

interface FeedbackFormProps {
  complaintId: string;
  userId: string;
  onSubmitSuccess?: () => void;
}

export default function FeedbackForm({ complaintId, userId, onSubmitSuccess }: FeedbackFormProps) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [wouldRecommend, setWouldRecommend] = useState(true);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          complaintId,
          userId,
          rating,
          comment,
          wouldRecommend,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        if (onSubmitSuccess) {
          onSubmitSuccess();
        }
        // Reset form after 2 seconds
        setTimeout(() => {
          setRating(5);
          setComment('');
          setWouldRecommend(true);
          setSubmitted(false);
        }, 2000);
      } else {
        const error = await response.json();
        alert(error.message || 'Error submitting feedback');
      }
    } catch (error) {
      console.error('Feedback submission error:', error);
      alert('Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
        <div className="text-green-700 font-medium">✅ Thank you for your feedback!</div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border p-6 space-y-4">
      <h3 className="text-lg font-bold">Share Your Feedback</h3>

      {/* Rating */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          How satisfied are you with the resolution?
        </label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="text-3xl transition hover:scale-125"
            >
              {star <= rating ? '⭐' : '☆'}
            </button>
          ))}
        </div>
        <div className="text-sm text-gray-600 mt-1">
          {rating === 1 && 'Very Unsatisfied'}
          {rating === 2 && 'Unsatisfied'}
          {rating === 3 && 'Neutral'}
          {rating === 4 && 'Satisfied'}
          {rating === 5 && 'Very Satisfied'}
        </div>
      </div>

      {/* Comment */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Additional Comments (Optional)
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value.slice(0, 500))}
          placeholder="Share your thoughts about how we handled your complaint..."
          rows={4}
          className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
        />
        <div className="text-xs text-gray-500 mt-1">
          {comment.length}/500 characters
        </div>
      </div>

      {/* Would Recommend */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="recommend"
          checked={wouldRecommend}
          onChange={(e) => setWouldRecommend(e.target.checked)}
          className="rounded"
        />
        <label htmlFor="recommend" className="text-sm text-gray-700">
          Would you recommend this system to other students?
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-medium transition"
      >
        {loading ? 'Submitting...' : 'Submit Feedback'}
      </button>
    </form>
  );
}
