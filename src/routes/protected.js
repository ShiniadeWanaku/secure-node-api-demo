const express = require('express');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Apply authentication middleware to all routes in this router
router.use(authenticateToken);

/**
 * GET /protected/profile
 * Get user profile (protected route)
 */
router.get('/profile', (req, res) => {
  res.json({
    message: 'Access granted to protected resource',
    user: {
      userId: req.user.userId,
      username: req.user.username,
      email: req.user.email
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /protected/data
 * Get some protected data
 */
router.get('/data', (req, res) => {
  const mockData = [
    { id: 1, name: 'Sensitive Data 1', value: 'Important information' },
    { id: 2, name: 'Sensitive Data 2', value: 'Confidential content' },
    { id: 3, name: 'Sensitive Data 3', value: 'Protected resource' }
  ];

  res.json({
    message: 'Protected data retrieved successfully',
    data: mockData,
    requestedBy: req.user.username,
    timestamp: new Date().toISOString()
  });
});

/**
 * POST /protected/action
 * Perform a protected action
 */
router.post('/action', (req, res) => {
  const { action, payload } = req.body;

  if (!action) {
    return res.status(400).json({
      error: 'Validation error',
      message: 'Action is required'
    });
  }

  res.json({
    message: 'Protected action executed successfully',
    action,
    payload,
    executedBy: req.user.username,
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /protected/admin
 * Admin-only route (demo - in production, add role-based middleware)
 */
router.get('/admin', (req, res) => {
  // In a real application, you would check user roles here
  if (req.user.username !== 'admin') {
    return res.status(403).json({
      error: 'Access denied',
      message: 'Admin privileges required'
    });
  }

  res.json({
    message: 'Admin area accessed',
    adminData: {
      totalUsers: 1,
      serverUptime: process.uptime(),
      memoryUsage: process.memoryUsage()
    },
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
