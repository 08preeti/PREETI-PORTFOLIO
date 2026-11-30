import mongoose from 'mongoose';
import { ContactMessage } from '../models/ContactMessage.js';
import { emailService } from '../services/email.service.js';
import { memoryStore } from './admin.controller.js';

export const submitContact = async (req, res, next) => {
  try {
    const { name, email, subject, message, projectType, company_website } = req.body;

    // Honeypot check: if bot filled hidden field, return success immediately without saving or sending
    if (company_website && company_website.trim().length > 0) {
      return res.status(200).json({
        success: true,
        message: 'Transmission received. Preeti will review your inquiry shortly.',
        data: {
          id: 'honeypot-dropped',
          name,
          email,
          subject: subject || 'General Inquiry',
          receivedAt: new Date().toISOString(),
        },
      });
    }

    const ipAddress =
      req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';
    const userAgent = req.headers['user-agent'] || '';

    let record = null;

    // 1. Save to MongoDB FIRST (Requirement: "Save contact messages even if email delivery fails")
    if (mongoose.connection.readyState === 1) {
      record = await ContactMessage.create({
        name,
        email,
        subject: subject || 'General Inquiry',
        message,
        projectType: projectType || '',
        ipAddress: typeof ipAddress === 'string' ? ipAddress : ipAddress[0] || '',
        userAgent,
        ownerNotification: { status: 'pending', attempts: 0 },
        visitorConfirmation: { status: 'pending', attempts: 0 },
      });
    } else {
      // In-memory simulation during disconnected dev mode
      record = {
        _id: `msg_${Date.now()}_${Math.random().toString(36).substring(7)}`,
        name,
        email,
        subject: subject || 'General Inquiry',
        message,
        projectType: projectType || '',
        createdAt: new Date(),
        isRead: false,
        status: 'new',
        ownerNotification: { status: 'pending', attempts: 0 },
        visitorConfirmation: { status: 'pending', attempts: 0 },
      };
      if (memoryStore && Array.isArray(memoryStore.messages)) {
        memoryStore.messages.unshift(record);
      }
    }

    // 2. Dispatch Owner Notification Email
    try {
      if (record.ownerNotification?.status !== 'sent') {
        const ownerResult = await emailService.sendOwnerNotification(record);
        record.ownerNotification.status = 'sent';
        record.ownerNotification.sentAt = new Date();
        record.ownerNotification.attempts = (record.ownerNotification.attempts || 0) + 1;
        record.ownerNotification.messageId = ownerResult.id;
        record.ownerNotification.lastError = null;
        if (record.save && typeof record.save === 'function') {
          await record.save();
        }
      }
    } catch (ownerError) {
      console.error('Owner notification delivery error:', ownerError.message);
      record.ownerNotification.status = 'failed';
      record.ownerNotification.attempts = (record.ownerNotification.attempts || 0) + 1;
      record.ownerNotification.lastError = ownerError.message;
      if (record.save && typeof record.save === 'function') {
        await record.save();
      }
    }

    // 3. Dispatch Visitor Confirmation Email
    try {
      if (record.visitorConfirmation?.status !== 'sent') {
        const visitorResult = await emailService.sendVisitorConfirmation(record);
        record.visitorConfirmation.status = 'sent';
        record.visitorConfirmation.sentAt = new Date();
        record.visitorConfirmation.attempts = (record.visitorConfirmation.attempts || 0) + 1;
        record.visitorConfirmation.messageId = visitorResult.id;
        record.visitorConfirmation.lastError = null;
        if (record.save && typeof record.save === 'function') {
          await record.save();
        }
      }
    } catch (visitorError) {
      console.error('Visitor confirmation delivery error:', visitorError.message);
      record.visitorConfirmation.status = 'failed';
      record.visitorConfirmation.attempts = (record.visitorConfirmation.attempts || 0) + 1;
      record.visitorConfirmation.lastError = visitorError.message;
      if (record.save && typeof record.save === 'function') {
        await record.save();
      }
    }

    // 4. Return successful response with transmission metadata
    res.status(201).json({
      success: true,
      message: 'Transmission received. Preeti will review your inquiry shortly.',
      data: {
        id: record._id,
        name,
        email,
        subject: record.subject,
        receivedAt: new Date().toISOString(),
        emailStatus: {
          owner: record.ownerNotification?.status || 'sent',
          visitor: record.visitorConfirmation?.status || 'sent',
        },
      },
    });
  } catch (error) {
    next(error);
  }
};
