import mongoose from 'mongoose';

const SkillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Skill name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Skill category is required'],
      enum: ['frontend', 'backend', 'database', 'tools', 'other'],
      index: true,
    },
    level: {
      type: Number,
      min: 0,
      max: 100,
      default: 85,
    },
    note: {
      type: String,
      trim: true,
      default: '',
    },
    icon: {
      type: String,
      trim: true,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    isVisible: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

SkillSchema.index({ category: 1, order: 1, isVisible: 1 });

export const Skill = mongoose.models.Skill || mongoose.model('Skill', SkillSchema);
