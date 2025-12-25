import express from 'express';
import * as videoController from '../controllers/videoController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import upload from '../config/multer.js';

const router = express.Router();

// All video routes require authentication
router.use(authenticate);

// Upload endpoint - all authenticated users can upload
router.post('/upload', upload.single('video'), videoController.uploadVideo);

// Get all videos
router.get('/', videoController.getVideos);

// Get specific video
router.get('/:id', videoController.getVideoById);

// Update video metadata - only owner can update
router.put('/:id', authorize('editor', 'admin'), videoController.updateVideo);

// Delete video - only owner can delete
router.delete('/:id', authorize('editor', 'admin'), videoController.deleteVideo);

// Stream video with range support
router.get('/:id/stream', videoController.streamVideo);

export default router;
