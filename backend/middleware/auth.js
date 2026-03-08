/**
 * Authentication & Authorization Middleware
 * - protect: requires valid JWT
 * - adminOnly: requires admin role
 */
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Protect routes - user must be logged in
export const protect = async (req, res, next) => {
  try {
    let token = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }
    if (!token) {
      return res.status(401).json({ message: 'Not authorized. Please login.' });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'User not found.' });
    }
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Not authorized. Invalid token.' });
  }
};

// Admin only - must have role 'admin'
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied. Admin only.' });
  }
};
