const jwt = require('jsonwebtoken');

// Protect routes
const adminAuth = (req, res, next) => {
  // Get token from header
  const token = req.header('x-auth-token');

  // Check if no token
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Handle mock admin
    if (decoded.admin && decoded.admin.id === 'mock_admin_id') {
      req.admin = {
        id: 'mock_admin_id',
        role: 'super_admin'
      };
      return next();
    }

    req.admin = decoded.admin;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

// Check admin role
const adminRole = (roles = []) => {
  return (req, res, next) => {
    if (!roles.includes(req.admin.role)) {
      return res.status(403).json({ msg: 'Access denied: Insufficient permissions' });
    }
    next();
  };
};

// Check admin permissions
const adminPermission = (permissions = []) => {
  return async (req, res, next) => {
    try {
      const Admin = require('../../models/admin/Admin');
      const admin = await Admin.findById(req.admin.id);

      if (!admin) {
        return res.status(404).json({ msg: 'Admin not found' });
      }

      // Check if admin has required permissions
      for (const permission of permissions) {
        if (!admin.permissions.get(permission)) {
          return res.status(403).json({ msg: `Access denied: Missing permission - ${permission}` });
        }
      }

      next();
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  };
};

module.exports = { adminAuth, adminRole, adminPermission };