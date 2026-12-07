import mongoose from 'mongoose';

let isConnected = false;
let isFallbackMode = false;
let connectionPromise = null;

export const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    isConnected = true;
    isFallbackMode = false;
    return true;
  }

  if (connectionPromise) {
    return connectionPromise;
  }

  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/abdulla_portfolio';

  connectionPromise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 4000,
    })
    .then((conn) => {
      isConnected = true;
      isFallbackMode = false;
      console.log(`[MongoDB] Connected: ${conn.connection.host}`);
      return true;
    })
    .catch((error) => {
      console.warn(`[MongoDB Warning] Could not connect to MongoDB (${error.message}).`);
      console.warn('[MongoDB Mode] Operating with resilient in-memory data store.');
      isConnected = false;
      isFallbackMode = true;
      return false;
    })
    .finally(() => {
      connectionPromise = null;
    });

  return connectionPromise;
};

export const getDBStatus = () => ({
  connected: mongoose.connection.readyState === 1 || isConnected,
  fallbackMode: isFallbackMode,
});
