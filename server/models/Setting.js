import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
  },
  eventOpen: {
    type: Boolean,
    default: true,
  },
});

export const Setting =
  mongoose.models.Setting || mongoose.model('Setting', settingSchema);
