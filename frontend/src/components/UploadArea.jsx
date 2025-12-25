import React from 'react';
import { FiUploadCloud } from 'react-icons/fi';

const UploadArea = ({ onFileSelect, isDragging, onDragEnter, onDragLeave, disabled }) => {
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDragLeave(e);
    onFileSelect(e);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition ${
        isDragging
          ? 'border-primary bg-blue-50'
          : 'border-gray-300 hover:border-primary'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <FiUploadCloud className="mx-auto mb-4 text-gray-400" size={48} />
      <p className="text-lg font-medium text-gray-700 mb-2">
        Drag & drop your video here
      </p>
      <p className="text-sm text-gray-500 mb-4">
        or click to select (MP4, AVI, MOV, MKV up to 5GB)
      </p>
      <label htmlFor="file-input" className="text-primary font-medium cursor-pointer hover:underline">
        Browse Files
      </label>
      <input
        id="file-input"
        type="file"
        accept="video/*"
        onChange={onFileSelect}
        disabled={disabled}
        className="hidden"
      />
    </div>
  );
};

export default UploadArea;
