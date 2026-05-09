'use client';

import { useState } from 'react';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
}

export default function EmergencyButton({ userId }: { userId: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emergencyType, setEmergencyType] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const emergencyTypes = [
    { id: 'harassment', label: '👤 Harassment' },
    { id: 'medical', label: '🏥 Medical Emergency' },
    { id: 'safety', label: '🚨 Safety Issue' },
    { id: 'other', label: '⚠️ Other' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/emergency', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId,
          type: emergencyType,
          description,
          location,
          severity: 'high',
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        // Reset form
        setEmergencyType('');
        setDescription('');
        setLocation('');

        // Close modal after 3 seconds
        setTimeout(() => {
          setIsOpen(false);
          setSubmitted(false);
        }, 3000);
      } else {
        alert('Error reporting emergency. Please try again.');
      }
    } catch (error) {
      console.error('Emergency submission error:', error);
      alert('Failed to report emergency');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Emergency Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-lg z-40 flex items-center gap-2 font-bold text-lg animate-pulse"
        title="Emergency Help"
      >
        🚨 SOS
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6">
            {submitted ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-green-600 mb-2">
                  Emergency Reported
                </h3>
                <p className="text-gray-600">
                  Help is on the way. A staff member will contact you shortly.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-red-600 mb-4">
                  🚨 Report Emergency
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Emergency Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Emergency Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {emergencyTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setEmergencyType(type.id)}
                          className={`p-2 rounded text-sm font-medium transition ${
                            emergencyType === type.id
                              ? 'bg-red-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Please describe the emergency..."
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                      required
                    />
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Block A, Ground Floor"
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                      disabled={loading}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!emergencyType || !description || loading}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 font-medium"
                    >
                      {loading ? 'Reporting...' : 'Report Emergency'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
