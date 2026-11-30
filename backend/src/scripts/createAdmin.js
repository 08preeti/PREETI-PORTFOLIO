import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDB } from '../config/db.js';
import { Admin } from '../models/Admin.js';

dotenv.config();

export const createAdmin = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error('❌ Error: ADMIN_EMAIL and ADMIN_PASSWORD must be defined in your environment (.env).');
    console.error('Usage: ADMIN_EMAIL=user@example.com ADMIN_PASSWORD=secure_pass npm run create-admin');
    process.exit(1);
  }

  const conn = await connectDB();
  if (!conn) {
    console.log(`ℹ️ MONGODB_URI not set. In dev mode, environment credentials [${email}] are active.`);
    return;
  }

  try {
    const existingAdmin = await Admin.findOne({ email: email.toLowerCase() });

    if (existingAdmin) {
      console.log(`ℹ️ Administrator account already exists for ${email}. Preserving existing credentials.`);
      return;
    }

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    await Admin.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'superadmin',
    });

    console.log(`✅ Administrator account created successfully for: ${email}`);
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
    }
  }
};

if (process.argv[1].endsWith('createAdmin.js')) {
  createAdmin();
}
