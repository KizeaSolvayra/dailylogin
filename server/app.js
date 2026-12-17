import express from 'express';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import apiRoutes from './routes/index.js';
import { connectDB } from './lib/db.js';
import { originCheck } from './middleware/originCheck.js';
import { apiRateLimiter } from './middleware/rateLimit.js';
import { errorHandler, AppError } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      // Allow Google Identity Services popups/One Tap to postMessage back
      crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
      contentSecurityPolicy: false,
    })
  );

  app.use(express.json({ limit: '16kb' }));
  app.use(cookieParser());
  app.use(originCheck);
  app.use('/api', apiRateLimiter);

  // Lazily ensure MongoDB connection in serverless/production
  app.use('/api', async (req, _res, next) => {
    if (mongoose.connection.readyState === 1) {
      return next();
    }
    if (!process.env.MONGODB_URI) {
      if (req.path === '/status') return next();
      return next(
        new AppError(500, 'SERVER_ERROR', 'Konfigurasi database belum tersedia.')
      );
    }
    try {
      await connectDB();
      next();
    } catch (err) {
      next(err);
    }
  });

  app.use('/api', apiRoutes);

  app.use('/api', (_req, _res, next) => {
    next(new AppError(404, 'NOT_FOUND', 'Endpoint API tidak ditemukan.'));
  });

  app.use(errorHandler);

  return app;
}

const app = createApp();
export default app;
