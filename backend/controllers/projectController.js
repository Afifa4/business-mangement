/**
 * Project Controller
 * CRUD for projects, search, filter by status
 */
import Project from '../models/Project.js';

// GET /api/projects - list projects (with optional search & status filter)
export const getProjects = async (req, res) => {
  try {
    const { search, status } = req.query;
    const filter = {};

    // Only show projects created by user, unless admin
    if (req.user.role !== 'admin') {
      filter.createdBy = req.user._id;
    }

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
    res.status(500).json({ message: err.message || 'Failed to fetch projects.' });
  }
};

// GET /api/projects/:id - get single project
export const getProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('createdBy', 'name email');
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    if (req.user.role !== 'admin' && project.createdBy._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not allowed to view this project.' });
    }
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to fetch project.' });
  }
};

// POST /api/projects - create project
export const createProject = async (req, res) => {
  try {
    const { title, description, status } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required.' });
    }
    const project = await Project.create({
      title: title.trim(),
      description: (description || '').trim(),
      status: status || 'Pending',
      createdBy: req.user._id,
    });
    const populated = await Project.findById(project._id).populate('createdBy', 'name email');
    res.status(201).json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to create project.' });
  }
};

// PUT /api/projects/:id - update project
export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    const isAdmin = req.user.role === 'admin';
    const isOwner = project.createdBy.toString() === req.user._id.toString();
    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Not allowed to update this project.' });
    }

    const { title, description, status, launchStatus } = req.body;
    if (title !== undefined) project.title = title.trim();
    if (description !== undefined) project.description = description.trim();
    if (status !== undefined && ['Pending', 'In Progress', 'Completed'].includes(status)) {
      project.status = status;
    }
    if (isAdmin && launchStatus !== undefined && ['active', 'inactive'].includes(launchStatus)) {
      project.launchStatus = launchStatus;
    }
    await project.save();
    const updated = await Project.findById(project._id).populate('createdBy', 'name email');
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to update project.' });
  }
};

// DELETE /api/projects/:id - delete project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found.' });
    const isAdmin = req.user.role === 'admin';
    const isOwner = project.createdBy.toString() === req.user._id.toString();
    if (!isAdmin && !isOwner) {
      return res.status(403).json({ message: 'Not allowed to delete this project.' });
    }
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted.' });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Failed to delete project.' });
  }
};
