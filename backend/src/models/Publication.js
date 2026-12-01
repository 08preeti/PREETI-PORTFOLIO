import mongoose from 'mongoose';

const PublicationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Publication title is required'],
      trim: true,
    },
    venue: {
      type: String,
      required: [true, 'Publication venue or journal is required'],
      trim: true,
    },
    year: {
      type: String,
      required: [true, 'Publication year is required'],
      trim: true,
    },
    date: {
      type: String,
      trim: true,
    },
    abstract: {
      type: String,
      required: [true, 'Abstract is required'],
    },
    authors: [
      {
        type: String,
        trim: true,
      },
    ],
    url: {
      type: String,
      trim: true,
      default: '',
    },
    doi: {
      type: String,
      trim: true,
      default: '',
    },
    tags: [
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

PublicationSchema.index({ order: 1, isVisible: 1, year: -1 });

export const Publication = mongoose.models.Publication || mongoose.model('Publication', PublicationSchema);
