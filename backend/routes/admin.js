/**
 * Admin routes: dashboard, users, projects (admin only)
 */
import express from 'express';
import {
  getDashboard,
  getUsers,
  getProjects,
  updateProject,
  deleteProject,
} from '../controllers/adminController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = express.Router();

// All admin routes require login + admin role
router.use(protect);
router.use(adminOnly);

router.get('/dashboard', getDashboard);
router.get('/users', getUsers);
router.get('/projects', getProjects);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

export default router;
