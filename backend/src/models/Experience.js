import mongoose from 'mongoose';

const ExperienceSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    role: {
      type: String,
      required: [true, 'Role title is required'],
      trim: true,
    },
    location: {
      type: String,
      trim: true,
      default: 'Bangalore, India',
    },
    period: {
      type: String,
      required: [true, 'Employment period is required'],
      trim: true,
    },
    startDate: {
      type: String,
      trim: true,
    },
    endDate: {
      type: String,
      trim: true,
      default: 'Present',
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    summary: {
      type: String,
      required: [true, 'Role summary is required'],
    },
    achievements: [
      {
        type: String,
        trim: true,
      },
    ],
    technologies: [
      {
        type: String,
        trim: true,
      },
    ],
    imageUrl: {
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

ExperienceSchema.index({ order: 1, isVisible: 1 });

export const Experience = mongoose.models.Experience || mongoose.model('Experience', ExperienceSchema);
