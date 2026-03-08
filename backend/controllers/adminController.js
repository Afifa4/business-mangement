/**
 * Admin Controller
 * Manage users, projects, dashboard stats
 */
import User from '../models/User.js';
import Project from '../models/Project.js';

// GET /api/admin/dashboard - summary stats
export const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProjects = await Project.countDocuments();
    const completedProjects = await Project.countDocuments({ status: 'Completed' });
    res.json({
      totalUsers,
      totalProjects,
      completedProjects,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to get dashboard.' });
  }
};

// GET /api/admin/users - list all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to get users.' });
  }
};

// GET /api/admin/projects - list all projects (admin)
export const getProjects = async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = {};
    if (search && search.trim()) {
      filter.$or = [
        { title: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
      ];
    }
    if (status && ['Pending', 'In Progress', 'Completed'].includes(status)) {
      filter.status = status;
    }
    const projects = await Project.find(filter)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to get projects.' });
  }
};

// PUT /api/admin/projects/:id - admin update (including launchStatus)
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    const { title, description, status, launchStatus } = req.body;
    if (title !== undefined) project.title = title.trim();
    if (description !== undefined) project.description = description.trim();
    if (status !== undefined && ['Pending', 'In Progress', 'Completed'].includes(status)) {
      project.status = status;
    }
    if (launchStatus !== undefined && ['active', 'inactive'].includes(launchStatus)) {
      project.launchStatus = launchStatus;
    }
    await project.save();
    const updated = await Project.findById(project._id).populate('createdBy', 'name email');
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to update project.' });
  }
};

// DELETE /api/admin/projects/:id - admin delete project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted.' });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to delete project.' });
  }
};
