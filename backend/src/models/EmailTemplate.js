import mongoose from 'mongoose';

const EmailTemplateSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      unique: true,
      enum: ['owner_notification', 'visitor_confirmation'],
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    htmlContent: {
      type: String,
      required: true,
    },
    textContent: {
      type: String,
      required: true,
    },
    updatedBy: {
      type: String,
      default: 'system',
    },
  },
  {
    timestamps: true,
  }
);

export const EmailTemplate =
  mongoose.models.EmailTemplate ||
  mongoose.model('EmailTemplate', EmailTemplateSchema);
