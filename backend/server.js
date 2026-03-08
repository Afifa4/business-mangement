/**
 * Business Management - Backend Server
 * Entry point for the API. Loads .env, connects to MongoDB, then starts Express.
 */
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

import { connectDB } from './config/db.js';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import projectRoutes from './routes/projects.js';
import adminRoutes from './routes/admin.js';

// Load environment variables from .env file (MONGODB_URI, PORT, JWT_SECRET, etc.)
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware: parse JSON and allow CORS
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'API is running' });
});

// Connect to MongoDB (using MONGODB_URI from .env), then start the server
async function start() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();
