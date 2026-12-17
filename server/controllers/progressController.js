import { buildProgressPayload } from '../lib/progress.js';

export async function getProgress(req, res, next) {
  try {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    const nowProvider = req.app.locals.nowProvider || (() => new Date());
    const progress = await buildProgressPayload(req.user, nowProvider());
    return res.status(200).json({ progress });
  } catch (err) {
    next(err);
  }
}
