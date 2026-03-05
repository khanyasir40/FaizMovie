const express = require('express');
const router = express.Router();
const { adminAuth, adminPermission } = require('../../middleware/admin/auth');
const User = require('../../models/User');
const Movie = require('../../models/Movie');
const Analytics = require('../../models/admin/Analytics');

// Mock data for development when database is not available
const mockStats = {
  totalUsers: 150,
  totalMovies: 1200,
  totalFavorites: 420,
  totalWatchlist: 280,
  totalRatings: 350,
  activeUsers: 45
};

// @route   GET api/admin/dashboard/stats
// @desc    Get platform statistics
// @access  Private - admin
router.get('/stats', adminAuth, async (req, res) => {
  try {
    // Check if we can access the database
    try {
      const [
        totalUsers,
        totalMovies,
        totalFavorites,
        totalWatchlist,
        totalRatings
      ] = await Promise.all([
        User.countDocuments(),
        Movie.countDocuments(),
        User.aggregate([
          { $project: { favoritesCount: { $size: "$favorites" } } },
          { $group: { _id: null, total: { $sum: "$favoritesCount" } } }
        ]),
        User.aggregate([
          { $project: { watchlistCount: { $size: "$watchlist" } } },
          { $group: { _id: null, total: { $sum: "$watchlistCount" } } }
        ]),
        User.aggregate([
          { $unwind: "$ratings" },
          { $count: "totalRatings" }
        ])
      ]);

      const stats = {
        totalUsers: totalUsers,
        totalMovies: totalMovies,
        totalFavorites: totalFavorites.length > 0 ? totalFavorites[0].total : 0,
        totalWatchlist: totalWatchlist.length > 0 ? totalWatchlist[0].total : 0,
        totalRatings: totalRatings ? totalRatings[0].totalRatings : 0,
        activeUsers: await User.countDocuments({ lastLogin: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } })
      };

      res.json(stats);
    } catch (dbErr) {
      // If database is not available, return mock stats
      console.log('Using mock stats due to database error:', dbErr.message);
      res.json(mockStats);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/admin/dashboard/analytics
// @access  Private - admin
router.get('/analytics', adminAuth, async (req, res) => {
  try {
    try {
      // Get recent analytics
      const analytics = await Analytics.find().sort({ date: -1 }).limit(30);
      
      // Calculate trends
      const trends = {
        userGrowth: [],
        movieGrowth: [],
        activity: []
      };

      // Get user registration trends
      const userRegistrations = await User.aggregate([
        {
          $group: {
            _id: {
              date: { $dateToString: { format: "%Y-%m-%d", date: "$date" } }
            },
            count: { $sum: 1 }
          }
        },
        { $sort: { "_id.date": 1 } }
      ]);

      // Get recent users
      const recentUsers = await User.find()
        .sort({ date: -1 })
        .limit(10)
        .select('name email date');

      // Get popular movies (based on favorites)
      const popularMovies = await User.aggregate([
        { $unwind: "$favorites" },
        { 
          $group: { 
            _id: "$favorites", 
            count: { $sum: 1 } 
          } 
        },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ]);

      res.json({
        analytics,
        trends: {
          ...trends,
          userRegistrations,
          recentUsers,
          popularMovies
        }
      });
    } catch (dbErr) {
      // If database is not available, return mock analytics data
      console.log('Using mock analytics due to database error:', dbErr.message);
      const mockAnalytics = {
        analytics: [],
        trends: {
          userRegistrations: [],
          recentUsers: [
            { name: 'Test User 1', email: 'test1@example.com', date: new Date() },
            { name: 'Test User 2', email: 'test2@example.com', date: new Date() }
          ],
          popularMovies: [
            { _id: 'tt0111161', count: 5 },
            { _id: 'tt0068646', count: 4 },
            { _id: 'tt0468569', count: 3 }
          ]
        }
      };
      res.json(mockAnalytics);
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;