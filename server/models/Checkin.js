import mongoose from 'mongoose';

const checkinSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  localDate: {
    type: String,
    required: true,
    match: /^\d{4}-\d{2}-\d{2}$/,
  },
  dayNumber: {
    type: Number,
    required: true,
    min: 1,
    max: 11,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Prevent duplicate check-ins on the same local calendar date or same dayNumber (race-condition safe)
checkinSchema.index({ userId: 1, localDate: 1 }, { unique: true });
checkinSchema.index({ userId: 1, dayNumber: 1 }, { unique: true });

export const Checkin =
  mongoose.models.Checkin || mongoose.model('Checkin', checkinSchema);
