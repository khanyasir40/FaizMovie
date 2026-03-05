const mongoose = require('mongoose');

const AnalyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now,
    index: true
  },
  metrics: {
    totalUsers: {
      type: Number,
      default: 0
    },
    activeUsers: {
      type: Number,
      default: 0
    },
    totalMovies: {
      type: Number,
      default: 0
    },
    totalFavorites: {
      type: Number,
      default: 0
    },
    totalWatchlistItems: {
      type: Number,
      default: 0
    },
    totalRatings: {
      type: Number,
      default: 0
    },
    dailyViews: {
      type: Number,
      default: 0
    },
    dailySearches: {
      type: Number,
      default: 0
    },
    popularGenres: {
      type: Map,
      of: Number,
      default: {}
    },
    peakHours: {
      type: Map,
      of: Number,
      default: {}
    }
  }
});

// `date` already has `index: true` above (avoid duplicate index warnings)

module.exports = mongoose.model('Analytics', AnalyticsSchema);