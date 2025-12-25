import Video from '../models/Video.js';

export const uploadVideo = async (videoData) => {
  const video = new Video({
    title: videoData.title,
    description: videoData.description || '',
    originalFilename: videoData.originalname,
    storedFilename: videoData.filename,
    fileSize: videoData.size,
    mimeType: videoData.mimetype,
    uploadedBy: videoData.userId,
    organization: videoData.organization,
    category: videoData.category || 'general',
    status: 'processing'
  });

  return await video.save();
};

export const getVideosByUser = async (userId, organization, filters = {}) => {
  const query = {
    uploadedBy: userId,
    organization: organization
  };

  // Add status filter if provided
  if (filters.status) {
    query.status = filters.status;
  }

  // Add sensitivity filter if provided
  if (filters.sensitivityResult) {
    query['sensitivityAnalysis.result'] = filters.sensitivityResult;
  }

  // Date range filter
  if (filters.startDate || filters.endDate) {
    query.createdAt = {};
    if (filters.startDate) query.createdAt.$gte = new Date(filters.startDate);
    if (filters.endDate) query.createdAt.$lte = new Date(filters.endDate);
  }

  return await Video.find(query)
    .sort({ createdAt: -1 })
    .limit(filters.limit || 20)
    .skip(filters.skip || 0);
};

export const getVideoById = async (videoId, userId, organization) => {
  return await Video.findOne({
    _id: videoId,
    organization: organization,
    $or: [
      { uploadedBy: userId },
      { 'sharedWith.userId': userId }
    ]
  }).populate('uploadedBy', 'username email');
};

export const updateVideoMetadata = async (videoId, userId, organization, metadata) => {
  const video = await Video.findOne({
    _id: videoId,
    uploadedBy: userId
  });

  if (!video) {
    throw new Error('Video not found or unauthorized');
  }

  if (metadata.title) video.title = metadata.title;
  if (metadata.description !== undefined) video.description = metadata.description;
  if (metadata.tags) video.tags = metadata.tags;
  if (metadata.category) video.category = metadata.category;
  if (metadata.isPublic !== undefined) video.isPublic = metadata.isPublic;

  return await video.save();
};

export const deleteVideo = async (videoId, userId, organization) => {
  console.log('deleteVideo called with:', { videoId, userId, organization });
  
  const video = await Video.findOne({
    _id: videoId,
    uploadedBy: userId
  });

  console.log('Video found:', { found: !!video, videoId, userId });
  if (!video) {
    // Debug: check if video exists at all
    const allVideo = await Video.findById(videoId);
    console.log('Video exists in DB:', !!allVideo);
    if (allVideo) {
      console.log('Video uploadedBy:', allVideo.uploadedBy);
      console.log('Request userId:', userId);
    }
    throw new Error('Video not found or unauthorized');
  }

  await Video.deleteOne({ _id: videoId });
  return { message: 'Video deleted successfully' };
};

export const updateProcessingStatus = async (videoId, status, progress = 0) => {
  return await Video.findByIdAndUpdate(
    videoId,
    {
      status,
      'processingProgress.percentage': progress,
      'processingProgress.currentStep': status
    },
    { new: true }
  );
};

export const updateSensitivityAnalysis = async (videoId, analysisResult) => {
  return await Video.findByIdAndUpdate(
    videoId,
    {
      'sensitivityAnalysis.status': 'completed',
      'sensitivityAnalysis.result': analysisResult.result,
      'sensitivityAnalysis.confidence': analysisResult.confidence,
      'sensitivityAnalysis.details': analysisResult.details,
      'sensitivityAnalysis.analyzedAt': new Date(),
      status: 'completed'
    },
    { new: true }
  );
};
