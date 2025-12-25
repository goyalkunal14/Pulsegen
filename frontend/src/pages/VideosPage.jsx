import React, { useState, useEffect } from 'react';
import { videoAPI } from '../services/api';
import VideoCard from '../components/VideoCard';
import { toast } from 'react-toastify';
import { FiLoader, FiSearch } from 'react-icons/fi';

const VideosPage = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    sensitivityResult: '',
    searchTerm: ''
  });

  useEffect(() => {
    fetchVideos();
  }, [filters]);

  const fetchVideos = async () => {
    setLoading(true);
    try {
      const response = await videoAPI.getVideos({
        status: filters.status || undefined,
        sensitivityResult: filters.sensitivityResult || undefined
      });
      setVideos(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch videos');
    } finally {
      setLoading(false);
    }
  };

  const handlePlayVideo = (video) => {
    window.location.href = videoAPI.streamVideo(video._id);
  };

  const handleDeleteVideo = async (videoId) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      try {
        await videoAPI.deleteVideo(videoId);
        toast.success('Video deleted successfully');
        setVideos(videos.filter(v => v._id !== videoId));
      } catch (error) {
        toast.error('Failed to delete video');
      }
    }
  };

  const filteredVideos = videos.filter(video =>
    video.title.toLowerCase().includes(filters.searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Video Library</h1>
        <p className="text-gray-600">Manage and stream your videos</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <FiSearch className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                value={filters.searchTerm}
                onChange={(e) => setFilters(prev => ({ ...prev, searchTerm: e.target.value }))}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Search videos..."
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="uploading">Uploading</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Content Safety</label>
            <select
              value={filters.sensitivityResult}
              onChange={(e) => setFilters(prev => ({ ...prev, sensitivityResult: e.target.value }))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">All Content</option>
              <option value="safe">Safe</option>
              <option value="flagged">Flagged</option>
              <option value="review_required">Needs Review</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => setFilters({ status: '', sensitivityResult: '', searchTerm: '' })}
              className="w-full px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium rounded-lg transition"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Videos Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <FiLoader className="animate-spin text-primary" size={48} />
        </div>
      ) : filteredVideos.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <p className="text-gray-600 mb-4">No videos found</p>
          <a href="/upload" className="text-primary font-semibold hover:underline">
            Upload your first video
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map(video => (
            <VideoCard
              key={video._id}
              video={video}
              onPlay={handlePlayVideo}
              onDelete={handleDeleteVideo}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default VideosPage;
