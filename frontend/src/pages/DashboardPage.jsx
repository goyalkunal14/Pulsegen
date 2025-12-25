import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { dashboardAPI } from '../services/api';
import Card from '../components/Card';
import { FiVideo, FiCheckCircle, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';
import { toast } from 'react-toastify';

const DashboardPage = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data.data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin">
          <FiVideo size={48} className="text-primary" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Welcome Back, {user?.username}! 👋</h1>
        <p className="text-gray-600">Here's what's happening with your videos today</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Total Videos"
          value={stats?.totalVideos || 0}
          icon={FiVideo}
          color="primary"
        />
        <Card
          title="Processing"
          value={stats?.processingVideos || 0}
          icon={FiTrendingUp}
          color="warning"
        />
        <Card
          title="Safe Content"
          value={stats?.safeVideos || 0}
          icon={FiCheckCircle}
          color="success"
        />
        <Card
          title="Flagged Content"
          value={stats?.flaggedVideos || 0}
          icon={FiAlertCircle}
          color="danger"
        />
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Storage Usage */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Storage Usage</h3>
          <div>
            <p className="text-sm text-gray-600 mb-2">
              {(stats?.totalStorage / (1024 * 1024 * 1024)).toFixed(2)} GB / 100 GB
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full"
                style={{
                  width: `${Math.min((stats?.totalStorage / (100 * 1024 * 1024 * 1024)) * 100, 100)}%`
                }}
              ></div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-2">
            <a href="/upload" className="block px-4 py-2 bg-primary hover:bg-primary/80 text-white rounded-lg text-center transition">
              Upload New Video
            </a>
            <a href="/videos" className="block px-4 py-2 bg-secondary hover:bg-secondary/80 text-white rounded-lg text-center transition">
              Browse Library
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
