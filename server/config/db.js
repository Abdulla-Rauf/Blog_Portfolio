import mongoose from 'mongoose';

let isConnected = false;
let isFallbackMode = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/abdulla_portfolio';
  
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500, // Quick fallback if local MongoDB is not running
    });
    isConnected = true;
    isFallbackMode = false;
    console.log(`[MongoDB] Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.warn(`[MongoDB Warning] Could not connect to MongoDB (${error.message}).`);
    console.warn('[MongoDB Mode] Operating with resilient in-memory data store for seamless demo & offline use.');
    isConnected = false;
    isFallbackMode = true;
    return false;
  }
};

export const getDBStatus = () => ({
  connected: isConnected,
  fallbackMode: isFallbackMode,
});
