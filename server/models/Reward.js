import mongoose from 'mongoose';

const rewardSchema = new mongoose.Schema({
  day: {
    type: Number,
    required: true,
    unique: true,
    enum: [3, 7, 11],
  },
  code: {
    type: String,
    required: true,
    trim: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
    trim: true,
  },
  active: {
    type: Boolean,
    default: true,
  },
});

export const Reward =
  mongoose.models.Reward || mongoose.model('Reward', rewardSchema);
