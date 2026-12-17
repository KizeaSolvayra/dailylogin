import mongoose from 'mongoose';

const globalCache = globalThis.__mongooseCache || {
  conn: null,
  promise: null,
};

globalThis.__mongooseCache = globalCache;

/**
 * Connect to MongoDB with module-level caching for serverless environments.
 */
export async function connectDB(uri = process.env.MONGODB_URI) {
  if (mongoose.connection.readyState === 1) {
    globalCache.conn = mongoose.connection;
    return globalCache.conn;
  }

  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not configured');
  }

  if (!globalCache.promise) {
    globalCache.promise = mongoose
      .connect(uri, {
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => m.connection)
      .catch((err) => {
        globalCache.promise = null;
        throw err;
      });
  }

  globalCache.conn = await globalCache.promise;
  return globalCache.conn;
}
