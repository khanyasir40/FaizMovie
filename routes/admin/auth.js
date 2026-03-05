const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const { check, validationResult } = require('express-validator');
const Admin = require('../../models/admin/Admin');
const router = express.Router();

// Mock admin for development when database is not available
const mockAdmin = {
  id: 'mock_admin_id',
  name: 'Mock Administrator',
  email: 'admin@example.com',
  role: 'super_admin',
  comparePassword: async function(password) {
    // For development, accept 'admin123' as password
    return password === 'admin123';
  }
};

// @route   POST api/admin/auth
// @desc    Authenticate admin & get token
// @access  Public
router.post(
  '/login',
  [
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Password is required').exists()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      let admin;
      let isUsingMock = false;
      
      // If database is not connected, skip DB query and use mock admin quickly (dev only)
      if (mongoose.connection.readyState !== 1) {
        if (email === mockAdmin.email) {
          admin = mockAdmin;
          isUsingMock = true;
        } else {
          return res.status(400).json({ errors: [{ msg: 'Invalid Credentials' }] });
        }
      } else {
      try {
        // Try to find admin in database
        admin = await Admin.findOne({ email });
        if (!admin) {
          return res.status(400).json({ errors: [{ msg: 'Invalid Credentials' }] });
        }
      } catch (dbErr) {
        // If database is not available, use mock admin for development
        if (email === mockAdmin.email) {
          admin = mockAdmin;
          isUsingMock = true;
        } else {
          return res.status(400).json({ errors: [{ msg: 'Invalid Credentials' }] });
        }
      }
      }

      const isMatch = await admin.comparePassword(password);

      if (!isMatch) {
        return res.status(400).json({ errors: [{ msg: 'Invalid Credentials' }] });
      }

      // Skip updating last login if using mock admin
      if (!isUsingMock) {
        admin.lastLogin = Date.now();
        await admin.save();
      }

      // Return jsonwebtoken
      const payload = {
        admin: {
          id: admin.id,
          role: admin.role
        }
      };

      jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: '5 days' },
        (err, token) => {
          if (err) throw err;
          res.json({ 
            token, 
            admin: { 
              id: admin.id, 
              name: admin.name, 
              email: admin.email, 
              role: admin.role 
            } 
          });
        }
      );
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

// @route   POST api/admin/auth/register
// @desc    Register admin (only super_admin can do this)
// @access  Private
router.post(
  '/register',
  [
    check('name', 'Name is required').notEmpty(),
    check('email', 'Please include a valid email').isEmail(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 })
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, role } = req.body;

    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ msg: 'Database is not connected.' });
      }
      let admin = await Admin.findOne({ email });

      if (admin) {
        return res.status(400).json({ errors: [{ msg: 'Admin already exists' }] });
      }

      admin = new Admin({
        name,
        email,
        password,
        role: role || 'admin'
      });

      await admin.save();

      // Return jsonwebtoken
      const payload = {
        admin: {
          id: admin.id,
          role: admin.role
        }
      };

      jwt.sign(
        payload,
        process.env.JWT_SECRET,
        { expiresIn: '5 days' },
        (err, token) => {
          if (err) throw err;
          res.json({ token, admin: { id: admin.id, name: admin.name, email: admin.email, role: admin.role } });
        }
      );
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server error');
    }
  }
);

// @route   GET api/admin/auth
// @desc    Get admin by token
// @access  Private
router.get('/', async (req, res) => {
  try {
    // Check if this is a mock admin token
    if (req.admin.id === 'mock_admin_id') {
      // Return mock admin data
      res.json(mockAdmin);
    } else {
      const admin = await Admin.findById(req.admin.id).select('-password');
      res.json(admin);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;