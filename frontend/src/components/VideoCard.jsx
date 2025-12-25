import React from 'react';
import { FiPlay, FiEdit2, FiTrash2, FiCheck, FiAlertTriangle } from 'react-icons/fi';

const VideoCard = ({ video, onPlay, onEdit, onDelete }) => {
  const getSensitivityColor = (result) => {
    switch (result) {
      case 'safe':
        return 'bg-green-100 text-green-800';
      case 'flagged':
        return 'bg-red-100 text-red-800';
      case 'review_required':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSensitivityIcon = (result) => {
    switch (result) {
      case 'safe':
        return <FiCheck size={16} />;
      case 'flagged':
        return <FiAlertTriangle size={16} />;
      default:
        return null;
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes, k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      {/* Video Thumbnail */}
      <div className="relative bg-gray-200 h-48 flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <button
          onClick={() => onPlay(video)}
          className="relative z-10 bg-primary hover:bg-primary/80 text-white p-4 rounded-full transition"
        >
          <FiPlay size={24} />
        </button>
      </div>

      {/* Video Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate mb-2">{video.title}</h3>
        
        {/* Metadata */}
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs text-gray-500">
            <p>{formatFileSize(video.fileSize)}</p>
            <p>{new Date(video.createdAt).toLocaleDateString()}</p>
          </div>
          
          {/* Sensitivity Badge */}
          {video.sensitivityAnalysis?.result && (
            <div className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${getSensitivityColor(video.sensitivityAnalysis.result)}`}>
              {getSensitivityIcon(video.sensitivityAnalysis.result)}
              {video.sensitivityAnalysis.result === 'safe' && 'Safe'}
              {video.sensitivityAnalysis.result === 'flagged' && 'Flagged'}
              {video.sensitivityAnalysis.result === 'review_required' && 'Review'}
            </div>
          )}
        </div>

        {/* Status */}
        <div className="mb-3">
          <p className="text-xs text-gray-600 mb-1">Status</p>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className={`h-1.5 rounded-full ${
                video.status === 'completed'
                  ? 'bg-success'
                  : video.status === 'failed'
                  ? 'bg-danger'
                  : 'bg-primary'
              }`}
              style={{
                width: `${
                  video.status === 'completed'
                    ? 100
                    : video.processingProgress?.percentage || 0
                }%`
              }}
            ></div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => onPlay(video)}
            className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary/80 text-white py-2 rounded transition text-sm"
          >
            <FiPlay size={16} />
            Play
          </button>
          <button
            onClick={() => onEdit(video)}
            className="p-2 hover:bg-gray-100 rounded transition"
          >
            <FiEdit2 size={18} className="text-gray-600" />
          </button>
          <button
            onClick={() => onDelete(video._id)}
            className="p-2 hover:bg-red-50 rounded transition"
          >
            <FiTrash2 size={18} className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
