import mongoose from 'mongoose';
import { Setting } from '../models/Setting.js';

export async function getStatus(_req, res, next) {
  try {
    const dbConnected = mongoose.connection.readyState === 1;
    let eventOpen = true;
    if (dbConnected) {
      const setting = await Setting.findOne({ key: 'event' }).lean();
      if (setting) {
        eventOpen = Boolean(setting.eventOpen);
      }
    }

    return res.status(200).json({
      ok: true,
      eventOpen,
      dbConnected,
    });
  } catch (err) {
    next(err);
  }
}
