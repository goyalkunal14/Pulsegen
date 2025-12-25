import * as videoService from '../services/videoService.js';
import * as processingService from '../services/processingService.js';
import { unlink } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const uploadVideo = async (req, res, next) => {
  try {
    console.log('Upload request received', {
      hasFile: !!req.file,
      fileInfo: req.file ? { filename: req.file.filename, size: req.file.size, mimetype: req.file.mimetype } : null,
      userId: req.user?.id,
      body: req.body
    });

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const { title, description, category } = req.body;

    if (!title) {
      // Clean up uploaded file if validation fails
      await unlink(req.file.path);
      return res.status(400).json({
        success: false,
        message: 'Video title is required'
      });
    }

    const organization = req.user?.organization || req.organization || 'default';

    const video = await videoService.uploadVideo({
      title,
      description,
      category,
      ...req.file,
      userId: req.user.id,
      organization: organization
    });

    console.log('Video uploaded successfully:', video._id);

    // Emit socket event for real-time update
    if (req.io) {
      req.io.emit('video:uploaded', {
        videoId: video._id,
        title: video.title,
        uploadedBy: req.user.username
      });
    }

    // Start processing in background
    processingService.analyzeVideoSensitivity(req.file.path)
      .then(result => {
        videoService.updateSensitivityAnalysis(video._id, result);
        if (req.io) {
          req.io.emit('processing:complete', {
            videoId: video._id,
            result: result.result
          });
        }
      })
      .catch(error => {
        console.error('Processing error:', error);
        videoService.updateProcessingStatus(video._id, 'failed');
      });

    res.status(201).json({
      success: true,
      message: 'Video uploaded successfully',
      data: video
    });
  } catch (error) {
    console.error('Upload controller error:', error);
    if (req.file) {
      await unlink(req.file.path).catch(() => {});
    }
    next(error);
  }
};

export const getVideos = async (req, res, next) => {
  try {
    const filters = {
      status: req.query.status,
      sensitivityResult: req.query.sensitivityResult,
      startDate: req.query.startDate,
      endDate: req.query.endDate,
      limit: parseInt(req.query.limit) || 20,
      skip: parseInt(req.query.skip) || 0
    };

    const organization = req.user?.organization || req.organization || 'default';

    const videos = await videoService.getVideosByUser(
      req.user.id,
      organization,
      filters
    );

    res.status(200).json({
      success: true,
      data: videos
    });
  } catch (error) {
    next(error);
  }
};

export const getVideoById = async (req, res, next) => {
  try {
    const organization = req.user?.organization || req.organization || 'default';
    
    const video = await videoService.getVideoById(
      req.params.id,
      req.user.id,
      organization
    );

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    video.viewCount += 1;
    await video.save();

    res.status(200).json({
      success: true,
      data: video
    });
  } catch (error) {
    next(error);
  }
};

export const updateVideo = async (req, res, next) => {
  try {
    const organization = req.user?.organization || req.organization || 'default';
    
    const video = await videoService.updateVideoMetadata(
      req.params.id,
      req.user.id,
      organization,
      req.body
    );

    res.status(200).json({
      success: true,
      message: 'Video updated successfully',
      data: video
    });
  } catch (error) {
    next(error);
  }
};

export const deleteVideo = async (req, res, next) => {
  try {
    console.log('deleteVideo controller called with:',  {
      videoId: req.params.id,
      userId: req.user?.id,
      userRole: req.user?.role,
      userOrganization: req.user?.organization
    });
    
    const organization = req.user?.organization || req.organization || 'default';
    
    const result = await videoService.deleteVideo(
      req.params.id,
      req.user.id,
      organization
    );

    if (req.io) {
      req.io.emit('video:deleted', {
        videoId: req.params.id
      });
    }

    res.status(200).json({
      success: true,
      message: result.message
    });
  } catch (error) {
    console.error('deleteVideo controller error:', error.message, error.stack);
    next(error);
  }
};

export const streamVideo = async (req, res, next) => {
  try {
    const video = await videoService.getVideoById(
      req.params.id,
      req.user.id,
      req.organization
    );

    if (!video) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }

    const filePath = path.join(
      __dirname,
      '../../uploads',
      video.storedFilename
    );

    // Range request support
    const range = req.headers.range;
    if (range) {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : video.fileSize - 1;
      const chunkSize = end - start + 1;

      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${video.fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': video.mimeType
      });
    } else {
      res.writeHead(200, {
        'Content-Length': video.fileSize,
        'Content-Type': video.mimeType
      });
    }

    const stream = require('fs').createReadStream(filePath);
    stream.pipe(res);
  } catch (error) {
    next(error);
  }
};
