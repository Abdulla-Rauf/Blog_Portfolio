import { SkillCategory } from '../models/Skill.js';
import { seedSkills } from '../services/seedData.js';
import { getDBStatus } from '../config/db.js';

export const getSkills = async (req, res) => {
  try {
    const dbStatus = getDBStatus();

    if (dbStatus.connected) {
      const skills = await SkillCategory.find().sort({ order: 1 });
      if (skills.length > 0) {
        return res.json({ success: true, count: skills.length, data: skills });
      }
    }

    return res.json({
      success: true,
      count: seedSkills.length,
      data: seedSkills,
      source: dbStatus.connected ? 'database' : 'in-memory-seed',
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
