import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/givadb');
    console.log('MongoDB Connected');

    // Default admin credentials
    const adminEmail = 'admin@aurora.com';
    const adminPassword = 'admin123';
    const adminName = 'Admin User';

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    
    if (existingAdmin) {
      // Update existing user to admin
      existingAdmin.role = 'admin';
      existingAdmin.password = adminPassword; // Will be hashed by pre-save hook
      await existingAdmin.save();
      console.log('✅ Existing user updated to admin');
      console.log(`\n📧 Email: ${adminEmail}`);
      console.log(`🔑 Password: ${adminPassword}\n`);
    } else {
      // Create new admin user
      const admin = await User.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin',
      });

      console.log('✅ Admin user created successfully!');
      console.log(`\n📧 Email: ${adminEmail}`);
      console.log(`🔑 Password: ${adminPassword}\n`);
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
};

createAdmin();

