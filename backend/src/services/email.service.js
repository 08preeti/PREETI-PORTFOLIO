import mongoose from 'mongoose';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { EmailTemplate } from '../models/EmailTemplate.js';
import { DEFAULT_TEMPLATES } from '../config/emailTemplates.js';

class EmailService {
  constructor() {
    this.resend = null;
    this.transporter = null;
    this.initProviders();
  }

  initProviders() {
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey && apiKey.trim() && !apiKey.startsWith('re_placeholder')) {
      try {
        this.resend = new Resend(apiKey);
      } catch (err) {
        console.warn('⚠️ Resend initialization warning:', err.message);
      }
    }

    // SMTP Fallback if configured
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        this.transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: parseInt(process.env.SMTP_PORT || '587', 10),
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });
      } catch (err) {
        console.warn('⚠️ SMTP Transporter initialization warning:', err.message);
      }
    }
  }

  /**
   * Safe HTML escaping function to prevent XSS / markup injection in email templates
   */
  escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Safe placeholder interpolation with HTML entity escaping
   */
  interpolate(template, variables, isHtml = false) {
    if (!template) return '';
    return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, key) => {
      if (Object.prototype.hasOwnProperty.call(variables, key)) {
        const val = variables[key];
        if (val === null || val === undefined) return '';
        return isHtml ? this.escapeHtml(val) : String(val);
      }
      return match;
    });
  }

  /**
   * Retrieve active email template (database override or built-in default)
   */
  async getTemplate(type) {
    if (mongoose.connection.readyState === 1) {
      try {
        const dbTemplate = await EmailTemplate.findOne({ type }).lean();
        if (dbTemplate) {
          return dbTemplate;
        }
      } catch {
        // Fallback silently if DB is in disconnected mode
      }
    }
    return DEFAULT_TEMPLATES[type] || null;
  }

  /**
   * Core send method that uses Resend first, then SMTP fallback.
   * In production, if no provider is configured or fails, it throws a real error rather than faking success.
   */
  async send({ to, subject, html, text, replyTo }) {
    const fromName = process.env.EMAIL_FROM_NAME || 'Preeti Chikkali (PANELVERSE)';
    const fromEmail = process.env.EMAIL_FROM || 'onboarding@resend.dev';
    const fromHeader = `"${fromName.replace(/[<>"]/g, '')}" <${fromEmail}>`;

    // 1. Try Resend provider
    if (this.resend) {
      const payload = {
        from: fromHeader,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        text,
      };
      if (replyTo) {
        payload.reply_to = replyTo;
      }

      const res = await this.resend.emails.send(payload);
      if (res.error) {
        throw new Error(res.error.message || 'Resend provider error');
      }
      return { success: true, provider: 'resend', id: res.data?.id || `res_${Date.now()}` };
    }

    // 2. Try SMTP fallback if configured
    if (this.transporter) {
      const info = await this.transporter.sendMail({
        from: fromHeader,
        to,
        subject,
        html,
        text,
        replyTo,
      });
      return { success: true, provider: 'smtp', id: info.messageId };
    }

    // 3. In production: Fail if no email provider is configured (NEVER pretend it sent)
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Email service unavailable: No active email provider configured (RESEND_API_KEY or SMTP).');
    }

    // 4. In local development only: Log simulated dispatch
    const simulatedId = `sim_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    console.log(`[SIMULATED DEV EMAIL] To: ${to} | Subject: "${subject}" | ID: ${simulatedId}`);
    return {
      success: true,
      provider: 'simulated-dev',
      id: simulatedId,
      notice: 'Simulated dispatch in development mode only.',
    };
  }

  /**
   * Send notification to owner
   */
  async sendOwnerNotification(messageDoc) {
    const ownerEmail =
      process.env.OWNER_NOTIFICATION_EMAIL ||
      process.env.ADMIN_EMAIL ||
      'chikkalipreeti08@gmail.com';

    const template = await this.getTemplate('owner_notification');
    if (!template) {
      throw new Error('Owner notification template not found');
    }

    const vars = {
      name: messageDoc.name,
      email: messageDoc.email,
      subject: messageDoc.subject || 'General Inquiry',
      message: messageDoc.message,
      date: new Date(messageDoc.createdAt || Date.now()).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      siteUrl: process.env.FRONTEND_URL || 'https://preetichikkali.dev',
    };

    const subject = this.interpolate(template.subject, vars, false);
    const html = this.interpolate(template.htmlContent, vars, true);
    const text = this.interpolate(template.textContent, vars, false);

    return this.send({
      to: ownerEmail,
      subject,
      html,
      text,
      replyTo: messageDoc.email,
    });
  }

  /**
   * Send acknowledgement to visitor
   */
  async sendVisitorConfirmation(messageDoc) {
    const template = await this.getTemplate('visitor_confirmation');
    if (!template) {
      throw new Error('Visitor confirmation template not found');
    }

    const vars = {
      name: messageDoc.name,
      email: messageDoc.email,
      subject: messageDoc.subject || 'General Inquiry',
      message: messageDoc.message,
      date: new Date(messageDoc.createdAt || Date.now()).toLocaleString('en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      siteUrl: process.env.FRONTEND_URL || 'https://preetichikkali.dev',
    };

    const subject = this.interpolate(template.subject, vars, false);
    const html = this.interpolate(template.htmlContent, vars, true);
    const text = this.interpolate(template.textContent, vars, false);

    return this.send({
      to: messageDoc.email,
      subject,
      html,
      text,
      replyTo: process.env.OWNER_NOTIFICATION_EMAIL || 'chikkalipreeti08@gmail.com',
    });
  }
}

export const emailService = new EmailService();
