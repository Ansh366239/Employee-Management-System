/**
 * Server Entry Point
 * AI-Based Employee Performance Analytics & Recommendation System
 * 
 * This server initializes the Express application, connects to MongoDB,
 * and mounts all API routes with proper middleware.
 */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');

// Import Routes
const employeeRoutes = require('./routes/employeeRoutes');
const aiRoutes = require('./routes/aiRoutes');
const authRoutes = require('./routes/authRoutes');

// Initialize Express App
const app = express();
const PORT = process.env.PORT || 8000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/employees', employeeRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/auth', authRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'AI-Based Employee Performance Analytics API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth (POST /signup, POST /login)',
      employees: '/api/employees (GET, POST, PUT, DELETE)',
      ai: '/api/ai (POST /recommend, POST /rank, POST /feedback)',
    },
  });
});

// Error Handling Middleware (must be after routes)
app.use(notFound);
app.use(errorHandler);

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
