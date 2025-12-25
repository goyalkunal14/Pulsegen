import mongoose from 'mongoose';

const processingLogSchema = new mongoose.Schema(
  {
    videoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Video',
      required: true
    },
    status: {
      type: String,
      enum: ['started', 'progress', 'completed', 'error'],
      required: true
    },
    message: String,
    progress: Number,
    errorDetails: Object,
    processingTime: Number,
    metadata: Object
  },
  {
    timestamps: true
  }
);

export default mongoose.model('ProcessingLog', processingLogSchema);
