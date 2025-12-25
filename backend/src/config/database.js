import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pulsegen';

const connectDB = async (retries = 5, delay = 5000) => {
  mongoose.set('strictQuery', false);

  const options = {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000
  };

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await mongoose.connect(MONGODB_URI, options);
      console.log('MongoDB connected successfully');

      mongoose.connection.on('disconnected', () => {
        console.warn('MongoDB disconnected');
      });

      mongoose.connection.on('reconnected', () => {
        console.log('MongoDB reconnected');
      });

      return;
    } catch (error) {
      console.error(`MongoDB connection attempt ${attempt} failed:`, error.message);
      if (attempt < retries) {
        await new Promise((res) => setTimeout(res, delay));
        console.log(`Retrying MongoDB connection (attempt ${attempt + 1}/${retries})...`);
      } else {
        console.error('All MongoDB connection attempts failed.');
        process.exit(1);
      }
    }
  }
};

export default connectDB;
