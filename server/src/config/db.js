import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/theprimeclasses';
  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 4000,
    });
    isConnected = true;
    console.log(`[MongoDB] Connected to ${uri}`);
    return true;
  } catch (err) {
    isConnected = false;
    console.warn(`[MongoDB] Unavailable (${err.message}). Running with in-memory fallback store.`);
    return false;
  }
}

export function getDBStatus() {
  return isConnected && mongoose.connection.readyState === 1;
}
