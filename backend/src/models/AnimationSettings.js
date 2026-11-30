import mongoose from 'mongoose';

const AnimationSettingsSchema = new mongoose.Schema(
  {
    enabled: {
      type: Boolean,
      default: true,
    },
    speed: {
      type: Number,
      default: 1.0, // 0.5, 1.0, 1.5, 2.0
    },
    intensity: {
      type: String,
      enum: ['subtle', 'medium', 'high'],
      default: 'medium',
    },
    parallaxEnabled: {
      type: Boolean,
      default: true,
    },
    hoverEffectsEnabled: {
      type: Boolean,
      default: true,
    },
    scrollEffectsEnabled: {
      type: Boolean,
      default: true,
    },
    respectReducedMotion: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const AnimationSettings =
  mongoose.models.AnimationSettings ||
  mongoose.model('AnimationSettings', AnimationSettingsSchema);
