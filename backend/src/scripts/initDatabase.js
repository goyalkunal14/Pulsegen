import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Video from '../models/Video.js';
import ProcessingLog from '../models/ProcessingLog.js';

dotenv.config();

const initializeDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pulsegen');
    console.log('✅ Connected to MongoDB');

    // Drop existing collections (optional - for development)
    // await mongoose.connection.dropCollection('users').catch(() => null);
    // await mongoose.connection.dropCollection('videos').catch(() => null);
    // await mongoose.connection.dropCollection('processinglogs').catch(() => null);

    // Create indexes
    console.log('📝 Creating indexes...');
    await User.collection.createIndex({ email: 1 }, { unique: true });
    await User.collection.createIndex({ username: 1 }, { unique: true });
    await Video.collection.createIndex({ uploadedBy: 1 });
    await Video.collection.createIndex({ organization: 1 });
    await ProcessingLog.collection.createIndex({ videoId: 1 });
    console.log('✅ Indexes created');

    // Seed sample users if none exist
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('📝 Seeding sample users...');
      
      const sampleUsers = [
        {
          username: 'admin',
          email: 'admin@pulsegen.com',
          password: 'password123',
          role: 'admin',
          organization: 'Pulsegen Corp',
          isActive: true
        },
        {
          username: 'editor',
          email: 'editor@pulsegen.com',
          password: 'password123',
          role: 'editor',
          organization: 'Pulsegen Corp',
          isActive: true
        },
        {
          username: 'viewer',
          email: 'viewer@pulsegen.com',
          password: 'password123',
          role: 'viewer',
          organization: 'Pulsegen Corp',
          isActive: true
        }
      ];

      await User.create(sampleUsers);
      console.log('✅ Sample users created');
      console.log('   - admin@pulsegen.com (password: password123)');
      console.log('   - editor@pulsegen.com (password: password123)');
      console.log('   - viewer@pulsegen.com (password: password123)');
    } else {
      console.log(`✅ ${userCount} users already exist in database`);
    }

    // Seed sample videos if none exist
    const videoCount = await Video.countDocuments();
    if (videoCount === 0) {
      console.log('📝 Seeding sample videos...');
      
      const adminUser = await User.findOne({ role: 'admin' });
      
      if (adminUser) {
        const sampleVideos = [
          {
            title: 'Sample Video 1',
            description: 'This is a sample video for testing',
            originalFilename: 'sample1.mp4',
            storedFilename: 'sample1_stored.mp4',
            fileSize: 1024000,
            duration: 60,
            mimeType: 'video/mp4',
            uploadedBy: adminUser._id,
            organization: 'Pulsegen Corp',
            status: 'completed',
            sensitivityAnalysis: {
              status: 'completed',
              result: 'safe',
              confidence: 95,
              details: { flaggedWords: 0, warnings: [] }
            },
            processingProgress: {
              percentage: 100,
              currentStep: 'completed',
              estimatedTimeRemaining: 0
            },
            tags: ['sample', 'test'],
            category: 'general',
            isPublic: true,
            viewCount: 5
          },
          {
            title: 'Sample Video 2',
            description: 'Another sample video',
            originalFilename: 'sample2.mp4',
            storedFilename: 'sample2_stored.mp4',
            fileSize: 2048000,
            duration: 120,
            mimeType: 'video/mp4',
            uploadedBy: adminUser._id,
            organization: 'Pulsegen Corp',
            status: 'processing',
            sensitivityAnalysis: {
              status: 'processing',
              result: 'safe',
              confidence: 0,
              details: {}
            },
            processingProgress: {
              percentage: 45,
              currentStep: 'sensitivity_analysis',
              estimatedTimeRemaining: 30
            },
            tags: ['sample', 'processing'],
            category: 'general',
            isPublic: false,
            viewCount: 0
          }
        ];

        await Video.insertMany(sampleVideos);
        console.log('✅ Sample videos created');
      }
    } else {
      console.log(`✅ ${videoCount} videos already exist in database`);
    }

    console.log('\n✅ Database initialization completed successfully!');
    console.log('\nYour database is ready with:');
    console.log('  - Collections: Users, Videos, ProcessingLogs');
    console.log('  - Sample users for testing');
    console.log('  - Sample videos for testing');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
    process.exit(1);
  }
};

// Run initialization
initializeDatabase();
