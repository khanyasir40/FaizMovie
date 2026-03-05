const express = require('express');
const router = express.Router();
const { adminAuth, adminPermission } = require('../../middleware/admin/auth');
const User = require('../../models/User');

// Mock users for development when database is not available
const mockUsers = [
  {
    _id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    date: new Date(),
    isActive: true
  },
  {
    _id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    date: new Date(),
    isActive: true
  }
];

// @route   GET api/admin/users
// @access  Private - admin
router.get('/', adminAuth, async (req, res) => {
  try {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;

      const users = await User.find()
        .select('-password')
        .sort({ date: -1 })
        .skip(skip)
        .limit(limit);

      const total = await User.countDocuments();

      res.json({
        users,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (dbErr) {
      // If database is not available, return mock users
      console.log('Using mock users due to database error:', dbErr.message);
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const skip = (page - 1) * limit;
      
      const paginatedUsers = mockUsers.slice(skip, skip + limit);
      
      res.json({
        users: paginatedUsers,
        pagination: {
          page,
          limit,
          total: mockUsers.length,
          pages: Math.ceil(mockUsers.length / limit)
        }
      });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/admin/users/:id
// @access  Private - admin
router.get('/:id', adminAuth, async (req, res) => {
  try {
    try {
      const user = await User.findById(req.params.id).select('-password');

      if (!user) {
        return res.status(404).json({ msg: 'User not found' });
      }

      res.json(user);
    } catch (dbErr) {
      // If database is not available, check mock users
      console.log('Checking mock users due to database error:', dbErr.message);
      const user = mockUsers.find(u => u._id === req.params.id);
      
      if (!user) {
        return res.status(404).json({ msg: 'User not found' });
      }
      
      res.json(user);
    }
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/admin/users/:id
// @access  Private - admin
router.put('/:id', adminAuth, async (req, res) => {
  try {
    try {
      const { name, email, isActive } = req.body;

      const userFields = {};
      if (name) userFields.name = name;
      if (email) userFields.email = email;
      if (typeof isActive !== 'undefined') userFields.isActive = isActive;

      const user = await User.findByIdAndUpdate(
        req.params.id,
        { $set: userFields },
        { new: true }
      ).select('-password');

      if (!user) {
        return res.status(404).json({ msg: 'User not found' });
      }

      res.json(user);
    } catch (dbErr) {
      // If database is not available, return error for mock users (since we can't update mock data)
      console.log('Cannot update user due to database error:', dbErr.message);
      return res.status(500).json({ msg: 'Database not available - cannot update user' });
    }
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/admin/users/:id
// @access  Private - admin
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    try {
      const user = await User.findById(req.params.id);

      if (!user) {
        return res.status(404).json({ msg: 'User not found' });
      }

      await User.findByIdAndRemove(req.params.id);

      res.json({ msg: 'User removed' });
    } catch (dbErr) {
      // If database is not available, return error for mock users (since we can't delete mock data)
      console.log('Cannot delete user due to database error:', dbErr.message);
      return res.status(500).json({ msg: 'Database not available - cannot delete user' });
    }
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/admin/users/search
// @access  Private - admin
router.get('/search/:query', adminAuth, async (req, res) => {
  try {
    try {
      const searchRegex = new RegExp(req.params.query, 'i');
      
      const users = await User.find({
        $or: [
          { name: { $regex: searchRegex } },
          { email: { $regex: searchRegex } }
        ]
      }).select('-password');

      res.json(users);
    } catch (dbErr) {
      // If database is not available, search mock users
      console.log('Searching mock users due to database error:', dbErr.message);
      const searchQuery = req.params.query.toLowerCase();
      
      const filteredUsers = mockUsers.filter(user => 
        user.name.toLowerCase().includes(searchQuery) || 
        user.email.toLowerCase().includes(searchQuery)
      );
      
      res.json(filteredUsers);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;