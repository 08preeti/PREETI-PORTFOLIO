import mongoose from 'mongoose';

const ContactMessageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Sender name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Sender email is required'],
      lowercase: true,
      trim: true,
      maxlength: [150, 'Email cannot exceed 150 characters'],
    },
    subject: {
      type: String,
      trim: true,
      default: 'General Inquiry',
      maxlength: [200, 'Subject cannot exceed 200 characters'],
    },
    message: {
      type: String,
      required: [true, 'Message content is required'],
      trim: true,
      maxlength: [5000, 'Message cannot exceed 5000 characters'],
    },
    projectType: {
      type: String,
      trim: true,
      default: '',
    },
    isRead: {
      type: Boolean,
      default: false,
      index: true,
    },
    readAt: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['new', 'replied', 'archived'],
      default: 'new',
      index: true,
    },
    // Email Delivery Tracking
    ownerNotification: {
      status: {
        type: String,
        enum: ['pending', 'sent', 'failed'],
        default: 'pending',
      },
      sentAt: { type: Date, default: null },
      attempts: { type: Number, default: 0 },
      lastError: { type: String, default: null },
      messageId: { type: String, default: null },
    },
    visitorConfirmation: {
      status: {
        type: String,
        enum: ['pending', 'sent', 'failed'],
        default: 'pending',
      },
      sentAt: { type: Date, default: null },
      attempts: { type: Number, default: 0 },
      lastError: { type: String, default: null },
      messageId: { type: String, default: null },
    },
    ipAddress: {
      type: String,
      trim: true,
      default: '',
    },
    userAgent: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

ContactMessageSchema.index({ createdAt: -1, isRead: 1 });
ContactMessageSchema.index({ 'ownerNotification.status': 1 });
ContactMessageSchema.index({ 'visitorConfirmation.status': 1 });

export const ContactMessage =
  mongoose.models.ContactMessage ||
  mongoose.model('ContactMessage', ContactMessageSchema);
