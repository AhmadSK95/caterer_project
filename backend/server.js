require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3001; // Fixed port consistency

// Security middleware with relaxed CSP for demo
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// CORS configuration - Optimized for development and production
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3001']
    : true, // Allow all origins in development
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// Rate limiting - Environment-aware configuration
const limiter = rateLimit({
  windowMs: process.env.NODE_ENV === 'production' 
    ? 15 * 60 * 1000 // 15 minutes in production
    : 1 * 60 * 1000, // 1 minute in development
  max: process.env.NODE_ENV === 'production' 
    ? 100 // Stricter in production
    : 1000, // More permissive for development
  message: { 
    error: 'Rate limit exceeded', 
    message: 'Please try again later',
    retryAfter: process.env.NODE_ENV === 'production' ? '15 minutes' : '1 minute'
  },
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api/', limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files
app.use(express.static('../'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API Routes (to be implemented)
app.use('/api/auth', require('./routes/auth')); // Authentication routes
app.use('/api/caterers', require('./routes/caterers')); // Caterer management
app.use('/api/orders', require('./routes/orders')); // Order management
app.use('/api/users', require('./routes/users')); // User management
app.use('/api/meal-plans', require('./routes/mealPlans')); // Meal plan routes
app.use('/api/professionals', require('./routes/professionals')); // Healthcare professionals

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  // Don't leak error details in production
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  res.status(err.status || 500).json({
    error: {
      message: err.message || 'Internal Server Error',
      ...(isDevelopment && { stack: err.stack })
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: {
      message: 'Route not found',
      path: req.path
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Caterer Connect API server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;