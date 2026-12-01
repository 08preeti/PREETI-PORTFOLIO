import mongoose from 'mongoose';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { EmailTemplate } from '../models/EmailTemplate.js';
import { DEFAULT_TEMPLATES } from '../config/emailTemplates.js';

const PUBLIC_WEBMAIL_DOMAINS = [
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
];

class EmailService {
  constructor() {
    this.resend = null;
    this.resendKeyUsed = null;
    this.transporter = null;
    this.smtpSignatureUsed = null;
    this.initProviders();
  }

  initProviders() {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    if (apiKey && !apiKey.startsWith('re_placeholder')) {
      if (this.resendKeyUsed !== apiKey) {
        try {
          this.resend = new Resend(apiKey);
          this.resendKeyUsed = apiKey;
        } catch (err) {
          console.warn('⚠️ Resend initialization warning:', err.message);
        }
      }
    } else {
      this.resend = null;
      this.resendKeyUsed = null;
    }

    // SMTP Fallback / Alternative provider (e.g. Gmail App Password SMTP)
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS;
    const smtpSig = `${smtpHost}:${process.env.SMTP_PORT || '587'}:${smtpUser}`;

    if (smtpHost && smtpUser && smtpPass) {
      if (this.smtpSignatureUsed !== smtpSig) {
        try {
          this.transporter = nodemailer.createTransport({
            host: smtpHost,
            port: parseInt(process.env.SMTP_PORT || '587', 10),
            secure: process.env.SMTP_SECURE === 'true' || process.env.SMTP_PORT === '465',
            auth: {
              user: smtpUser,
              pass: smtpPass,
            },
          });
          this.smtpSignatureUsed = smtpSig;
        } catch (err) {
          console.warn('⚠️ SMTP Transporter initialization warning:', err.message);
        }
      }
    } else {
      this.transporter = null;
      this.smtpSignatureUsed = null;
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
   * Resolve sender address safely for Resend vs SMTP.
   * Resend rejects unverified public webmail domains like @gmail.com with 403.
   */
  resolveResendFrom(fromName, configuredEmail) {
    const cleanName = String(fromName || 'Preeti Chikkali (PANELVERSE)').replace(/[<>"]/g, '');
    const domain = String(configuredEmail || '').split('@')[1]?.toLowerCase() || '';
    if (!configuredEmail || PUBLIC_WEBMAIL_DOMAINS.includes(domain)) {
      return `"${cleanName}" <onboarding@resend.dev>`;
    }
    return `"${cleanName}" <${configuredEmail}>`;
  }

  /**
   * Core send method that re-checks providers lazily (solving ESM dotenv import ordering),
   * uses SMTP first if configured with a Gmail/SMTP account or as fallback if Resend cannot send to recipient,
   * and never silently fakes success when a real provider is configured or in production.
   */
  async send({ to, subject, html, text, replyTo }) {
    // Ensure providers reflect current process.env (handles ESM module hoisting)
    this.initProviders();

    const fromName = process.env.EMAIL_FROM_NAME || 'Preeti Chikkali (PANELVERSE)';
    const configuredFrom = (process.env.EMAIL_FROM || '').trim();
    const cleanName = fromName.replace(/[<>"]/g, '');
    const smtpFromHeader = `"${cleanName}" <${process.env.SMTP_USER || configuredFrom || 'onboarding@resend.dev'}>`;
    const resendFromHeader = this.resolveResendFrom(cleanName, configuredFrom);

    let lastError = null;
    const configuredDomain = configuredFrom.split('@')[1]?.toLowerCase() || '';
    const isPublicWebmailFrom = !configuredFrom || PUBLIC_WEBMAIL_DOMAINS.includes(configuredDomain);

    // If SMTP is configured AND EMAIL_FROM is a public webmail domain (e.g. @gmail.com),
    // prefer SMTP directly so we avoid predictable Resend 403 domain/sandbox rejections.
    const trySmtpFirst = Boolean(this.transporter && isPublicWebmailFrom);

    if (trySmtpFirst) {
      try {
        const info = await this.transporter.sendMail({
          from: smtpFromHeader,
          to,
          subject,
          html,
          text,
          replyTo,
        });
        return { success: true, provider: 'smtp', id: info.messageId };
      } catch (smtpErr) {
        lastError = smtpErr;
        if (!this.resend) {
          throw smtpErr;
        }
        console.warn(`⚠️ SMTP delivery failed (${smtpErr.message}); attempting Resend fallback...`);
      }
    }

    // Try Resend provider if configured
    if (this.resend) {
      try {
        const payload = {
          from: resendFromHeader,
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
      } catch (resendErr) {
        lastError = resendErr;
        // If SMTP fallback exists and wasn't already tried, fall through and deliver via SMTP
        if (trySmtpFirst || !this.transporter) {
          throw resendErr;
        }
        console.warn(`⚠️ Resend delivery failed (${resendErr.message}); attempting SMTP fallback...`);
      }
    }

    // Try SMTP fallback if configured and not already attempted
    if (this.transporter && !trySmtpFirst) {
      const info = await this.transporter.sendMail({
        from: smtpFromHeader,
        to,
        subject,
        html,
        text,
        replyTo,
      });
      return { success: true, provider: 'smtp', id: info.messageId };
    }

    if (lastError) {
      throw lastError;
    }

    // 3. In production: Fail if no email provider is configured (NEVER pretend it sent)
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Email service unavailable: No active email provider configured (RESEND_API_KEY or SMTP).');
    }

    // 4. In local development only when NO provider env vars are configured: Log simulated dispatch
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
