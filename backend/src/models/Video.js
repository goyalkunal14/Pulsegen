import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a video title'],
      trim: true
    },
    description: {
      type: String,
      default: ''
    },
    originalFilename: {
      type: String,
      required: true
    },
    storedFilename: {
      type: String,
      required: true
    },
    fileSize: {
      type: Number,
      required: true
    },
    duration: {
      type: Number,
      default: 0
    },
    mimeType: {
      type: String,
      required: true
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    organization: {
      type: String,
      default: 'default'
    },
    status: {
      type: String,
      enum: ['uploading', 'processing', 'completed', 'failed'],
      default: 'uploading'
    },
    sensitivityAnalysis: {
      status: {
        type: String,
        enum: ['pending', 'processing', 'completed', 'failed'],
        default: 'pending'
      },
      result: {
        type: String,
        enum: ['safe', 'flagged', 'review_required', null],
        default: null
      },
      confidence: {
        type: Number,
        default: 0
      },
      details: {
        type: Object,
        default: {}
      },
      analyzedAt: Date
    },
    processingProgress: {
      percentage: {
        type: Number,
        default: 0
      },
      currentStep: {
        type: String,
        default: 'initialization'
      },
      estimatedTimeRemaining: {
        type: Number,
        default: 0
      }
    },
    tags: [String],
    category: {
      type: String,
      default: 'general'
    },
    isPublic: {
      type: Boolean,
      default: false
    },
    viewCount: {
      type: Number,
      default: 0
    },
    sharedWith: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        role: {
          type: String,
          enum: ['viewer', 'editor'],
          default: 'viewer'
        }
      }
    ],
    thumbnailPath: String,
    streamingUrl: String
  },
  {
    timestamps: true
  }
);

// Index for better query performance
videoSchema.index({ uploadedBy: 1, organization: 1 });
videoSchema.index({ 'sensitivityAnalysis.result': 1 });
videoSchema.index({ createdAt: -1 });

export default mongoose.model('Video', videoSchema);
