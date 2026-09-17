import { Project } from '../models/Project.js';
import { seedProjects } from '../services/seedData.js';
import { getDBStatus } from '../config/db.js';

export const getProjects = async (req, res) => {
  try {
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=120');
    const { category } = req.query;
    const dbStatus = getDBStatus();

    if (dbStatus.connected) {
      const query = category && category !== 'All' ? { category } : {};
      const projects = await Project.find(query).sort({ order: 1 }).lean();
      if (projects.length > 0) {
        return res.json({ success: true, count: projects.length, data: projects });
      }
    }

    // Fallback or unseeded database
    let filtered = seedProjects;
    if (category && category !== 'All') {
      filtered = seedProjects.filter((p) => p.category.toLowerCase().includes(category.toLowerCase()));
    }

    return res.json({
      success: true,
      count: filtered.length,
      data: filtered,
      source: dbStatus.connected ? 'database' : 'in-memory-seed',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getProjectBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const dbStatus = getDBStatus();

    if (dbStatus.connected) {
      res.set('Cache-Control', 'public, max-age=120, stale-while-revalidate=300');
      const project = await Project.findOne({ slug }).lean();
      if (project) {
        return res.json({ success: true, data: project });
      }
    }

    const found = seedProjects.find((p) => p.slug === slug);
    if (found) {
      return res.json({ success: true, data: found });
    }

    return res.status(404).json({ success: false, message: 'Project not found' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
