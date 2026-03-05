const mongoose = require('mongoose');
const Admin = require('./models/admin/Admin');
require('dotenv').config();

const setupAdmin = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/movieapp');
    console.log('Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ email: 'admin@example.com' });
    
    if (existingAdmin) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    // Create default admin user
    const admin = new Admin({
      name: 'Administrator',
      email: 'admin@example.com',
      password: 'admin123', // Change this after first login
      role: 'super_admin',
      permissions: {
        manage_users: true,
        view_analytics: true,
        manage_movies: true,
        manage_platform: true
      }
    });

    await admin.save();
    console.log('Admin user created successfully!');
    console.log('Email: admin@example.com');
    console.log('Password: admin123');
    console.log('Please change the password after first login.');

    process.exit(0);
  } catch (err) {
    console.error('Error setting up admin:', err.message);
    process.exit(1);
  }
};

setupAdmin();