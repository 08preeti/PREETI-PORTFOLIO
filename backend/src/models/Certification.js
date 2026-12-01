import mongoose from 'mongoose';

const CertificationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Certification name is required'],
      trim: true,
    },
    issuer: {
      type: String,
      required: [true, 'Issuer is required'],
      trim: true,
    },
    issueDate: {
      type: String,
      required: [true, 'Issue date is required'],
      trim: true,
    },
    expiryDate: {
      type: String,
      trim: true,
      default: 'No Expiration',
    },
    credentialId: {
      type: String,
      trim: true,
      default: '',
    },
    credentialUrl: {
      type: String,
      trim: true,
      default: '',
    },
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

CertificationSchema.index({ order: 1, isVisible: 1 });

export const Certification = mongoose.models.Certification || mongoose.model('Certification', CertificationSchema);
