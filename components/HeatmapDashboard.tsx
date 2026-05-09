'use client';

import { useEffect, useState } from 'react';

interface HeatmapData {
  summary: {
    total: number;
    resolved: number;
    open: number;
    urgent: number;
    resolutionRate: string | number;
  };
  categoryStats: Array<{
    _id: string;
    count: number;
    urgent: number;
    resolved: number;
  }>;
  locationStats: Array<{
    _id: string;
    count: number;
    urgent: number;
    resolved: number;
  }>;
  statusStats: Array<{
    _id: string;
    count: number;
  }>;
  priorityStats: Array<{
    _id: string;
    count: number;
  }>;
  timeSeriesData: Array<{
    _id: string;
    count: number;
  }>;
}

export default function HeatmapDashboard() {
  const [data, setData] = useState<HeatmapData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHeatmapData();
  }, []);

  const fetchHeatmapData = async () => {
    try {
      const response = await fetch('/api/heatmap');
      const result = await response.json();
      if (result.success) {
        setData(result.data);
      }
    } catch (error) {
      console.error('Error fetching heatmap data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">Loading dashboard data...</div>
      </div>
    );
  }

  if (!data) {
    return <div className="text-red-500">Failed to load dashboard data</div>;
  }

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-2">Total Complaints</div>
          <div className="text-3xl font-bold text-blue-600">{data.summary.total}</div>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-2">Resolved</div>
          <div className="text-3xl font-bold text-green-600">{data.summary.resolved}</div>
        </div>
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-2">Open</div>
          <div className="text-3xl font-bold text-orange-600">{data.summary.open}</div>
        </div>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-2">Urgent</div>
          <div className="text-3xl font-bold text-red-600">{data.summary.urgent}</div>
        </div>
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
          <div className="text-sm text-gray-600 mb-2">Resolution Rate</div>
          <div className="text-3xl font-bold text-purple-600">{data.summary.resolutionRate}%</div>
        </div>
      </div>

      {/* Category Heatmap */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-lg font-bold mb-4">Complaints by Category</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {data.categoryStats.length > 0 ? (
            data.categoryStats.map((cat) => {
              const intensity = Math.min((cat.count / data.summary.total) * 100, 100);
              const bgColor = intensity > 30 ? 'bg-red-100' : intensity > 15 ? 'bg-yellow-100' : 'bg-green-100';
              const textColor = intensity > 30 ? 'text-red-800' : intensity > 15 ? 'text-yellow-800' : 'text-green-800';

              return (
                <div
                  key={cat._id}
                  className={`${bgColor} ${textColor} rounded-lg p-4 border-2 transition`}
                  style={{
                    borderColor: intensity > 30 ? '#dc2626' : intensity > 15 ? '#f59e0b' : '#16a34a',
                  }}
                >
                  <div className="font-semibold mb-2 capitalize">{cat._id}</div>
                  <div className="text-sm">
                    <div>📊 Total: {cat.count}</div>
                    <div>🚨 Urgent: {cat.urgent}</div>
                    <div>✅ Resolved: {cat.resolved}</div>
                  </div>
                  <div className="mt-2 w-full bg-gray-300 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        intensity > 30 ? 'bg-red-600' : intensity > 15 ? 'bg-yellow-600' : 'bg-green-600'
                      }`}
                      style={{ width: `${intensity}%` }}
                    ></div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-4 text-gray-500 text-center py-4">
              No data available
            </div>
          )}
        </div>
      </div>

      {/* Location Heatmap */}
      {data.locationStats.length > 0 && (
        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-bold mb-4">Hotspot Locations</h3>
          <div className="space-y-3">
            {data.locationStats.map((loc) => {
              const maxCount = Math.max(...data.locationStats.map((l) => l.count));
              const intensity = (loc.count / maxCount) * 100;

              return (
                <div key={loc._id} className="flex items-center gap-4">
                  <div className="w-32 text-sm font-medium truncate">{loc._id}</div>
                  <div className="flex-1">
                    <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
                      <div
                        className="h-6 bg-gradient-to-r from-yellow-400 to-red-600 flex items-center justify-center text-white text-sm font-bold transition"
                        style={{ width: `${intensity}%` }}
                      >
                        {intensity > 20 && `${loc.count}`}
                      </div>
                    </div>
                  </div>
                  <div className="w-16 text-right">
                    <span className="text-lg font-bold">{loc.count}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Status Breakdown */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-lg font-bold mb-4">Status Distribution</h3>
        <div className="flex flex-wrap gap-4">
          {data.statusStats.map((status) => {
            const percentage = ((status.count / data.summary.total) * 100).toFixed(1);
            const colors: { [key: string]: string } = {
              open: 'bg-blue-500',
              pending: 'bg-yellow-500',
              'in-progress': 'bg-orange-500',
              resolved: 'bg-green-500',
              closed: 'bg-gray-500',
            };

            return (
              <div key={status._id} className="flex items-center gap-2">
                <div
                  className={`w-4 h-4 rounded-full ${colors[status._id] || 'bg-gray-400'}`}
                ></div>
                <span className="capitalize font-medium">{status._id}</span>
                <span className="text-gray-600">{percentage}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Priority Breakdown */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-lg font-bold mb-4">Priority Distribution</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {data.priorityStats.map((priority) => {
            const percentage = ((priority.count / data.summary.total) * 100).toFixed(1);
            const icons: { [key: string]: string } = {
              low: '🟢',
              medium: '🟡',
              high: '🟠',
              urgent: '🔴',
            };

            return (
              <div key={priority._id} className="text-center">
                <div className="text-3xl mb-2">{icons[priority._id] || '⚪'}</div>
                <div className="font-semibold capitalize">{priority._id}</div>
                <div className="text-gray-600">{priority.count} ({percentage}%)</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Refresh Button */}
      <div className="flex justify-center">
        <button
          onClick={fetchHeatmapData}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          🔄 Refresh Data
        </button>
      </div>
    </div>
  );
}
