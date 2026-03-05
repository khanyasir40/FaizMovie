const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
// Ensure local `.env` values take precedence over any OS-level env vars (e.g. PORT)
require('dotenv').config({ override: true });

// Fail fast if MongoDB is not connected (prevents long buffering timeouts)
mongoose.set('bufferCommands', false);

// Log minimal config (avoid printing secrets)
console.log('Config:', {
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  MONGO_URI_configured: Boolean(process.env.MONGO_URI),
  TMDB_API_KEY_configured: Boolean(process.env.TMDB_API_KEY)
});

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Define routes
app.use('/api/users', require('./routes/api/users'));
app.use('/api/auth', require('./routes/api/auth'));
app.use('/api/movies', require('./routes/api/movies'));
app.use('/api/recommendations', require('./routes/api/recommendations'));

// Admin routes
app.use('/api/admin/auth', require('./routes/admin/auth'));
app.use('/api/admin/dashboard', require('./routes/admin/dashboard'));
app.use('/api/admin/users', require('./routes/admin/users'));

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/movieapp', {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000
    });
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    console.log('⚠️  MongoDB not available - App will run with limited functionality');
    console.log('📝 User registration/login will not work without database');
    console.log('🎬 Movie browsing and search will work with mock data');
    console.log('💡 To enable full features, set up MongoDB Atlas (see setup-mongodb-atlas.md)');
    // Don't exit process, let the app run without database for now
    console.log('✅ Continuing without database connection...');
  }
};

// Call the connectDB function
connectDB();

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static('client/build'));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
  });
}

// Define PORT (default matches `client/package.json` proxy)
const PORT = Number(process.env.PORT) || 5008;

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));