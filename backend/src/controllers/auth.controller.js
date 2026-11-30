import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import { Admin } from '../models/Admin.js';

const isDBConnected = () => mongoose.connection.readyState === 1;

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!process.env.JWT_SECRET) {
      console.error('FATAL: JWT_SECRET environment variable is missing.');
      return res.status(500).json({
        success: false,
        message: 'Authentication service configuration error.',
      });
    }

    let adminRecord = null;
    let isValidPassword = false;

    // 1. Check MongoDB admin collection
    if (isDBConnected()) {
      adminRecord = await Admin.findOne({ email: email.toLowerCase() });
      if (adminRecord) {
        isValidPassword = await adminRecord.comparePassword(password);
      }
    }

    // 2. If not found in DB, check explicitly configured environment variables (NO hardcoded defaults)
    if (!isValidPassword && process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
      const envEmail = process.env.ADMIN_EMAIL.trim().toLowerCase();
      const envPass = process.env.ADMIN_PASSWORD;

      if (email.toLowerCase() === envEmail && password === envPass) {
        isValidPassword = true;
        adminRecord = {
          _id: 'env-configured-admin',
          email: envEmail,
          role: 'superadmin',
        };
      }
    }

    if (!isValidPassword || !adminRecord) {
      return res.status(401).json({
        success: false,
        message: 'Invalid administrative credentials.',
      });
    }

    // Sign JWT with strict secret
    const token = jwt.sign(
      {
        id: adminRecord._id,
        email: adminRecord.email,
        role: adminRecord.role || 'superadmin',
      },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Update last login timestamp if in DB
    if (isDBConnected() && adminRecord.save && typeof adminRecord.save === 'function') {
      adminRecord.lastLogin = new Date();
      await adminRecord.save();
    }

    // Set secure HTTP-only cookie (Never expose token in response body)
    const isProduction = process.env.NODE_ENV === 'production';
    res.cookie('admin_token', token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: '/',
    });

    // Provide a dedicated CSRF verification token in a separate non-httpOnly cookie
    const csrfToken = jwt.sign({ sub: adminRecord._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('XSRF-TOKEN', csrfToken, {
      httpOnly: false,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/',
    });

    res.status(200).json({
      success: true,
      message: 'Authentication successful.',
      admin: {
        id: adminRecord._id,
        email: adminRecord.email,
        role: adminRecord.role || 'superadmin',
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res) => {
  const isProduction = process.env.NODE_ENV === 'production';
  const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
  };

  res.clearCookie('admin_token', cookieOptions);
  res.clearCookie('XSRF-TOKEN', { ...cookieOptions, httpOnly: false });

  res.status(200).json({
    success: true,
    message: 'Administrator logged out successfully.',
  });
};

export const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    admin: req.admin,
  });
};
