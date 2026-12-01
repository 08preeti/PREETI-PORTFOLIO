import mongoose from 'mongoose';

const AssetSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    publicId: {
      type: String,
      default: '',
      trim: true,
    },
    format: {
      type: String,
      default: 'image',
    },
    bytes: {
      type: Number,
      default: 0,
    },
    width: {
      type: Number,
      default: 0,
    },
    height: {
      type: Number,
      default: 0,
    },
    folder: {
      type: String,
      default: 'general',
      trim: true,
      lowercase: true,
    },
    mimeType: {
      type: String,
      default: '',
      trim: true,
    },
    resourceType: {
      type: String,
      default: 'image',
      trim: true,
    },
    tags: [{ type: String, trim: true }],
  },
  {
    timestamps: true,
  }
);

export const Asset = mongoose.models.Asset || mongoose.model('Asset', AssetSchema);
