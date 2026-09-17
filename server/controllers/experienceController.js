import { Experience } from '../models/Experience.js';
import { seedExperience } from '../services/seedData.js';
import { getDBStatus } from '../config/db.js';

export const getExperience = async (req, res) => {
  try {
    const dbStatus = getDBStatus();

    if (dbStatus.connected) {
      const experiences = await Experience.find().sort({ order: 1 });
      if (experiences.length > 0) {
        return res.json({ success: true, count: experiences.length, data: experiences });
      }
    }

    return res.json({
      success: true,
      count: seedExperience.length,
      data: seedExperience,
      source: dbStatus.connected ? 'database' : 'in-memory-seed',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
