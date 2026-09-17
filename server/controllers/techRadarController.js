import mongoose from 'mongoose';
import { TechUpdate } from '../models/TechUpdate.js';
import { SEED_TECH_UPDATES, syncTechUpdatesWithGemini } from '../services/techUpdateCollector.js';
import { getDBStatus } from '../config/db.js';

// Helper to escape regex special characters to prevent ReDoS / Regex Injection
const escapeRegex = (string) => {
  return typeof string === 'string' ? string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';
};

export const getTechUpdates = async (req, res) => {
  try {
    res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=120');
    let { category, search } = req.query;
    const dbStatus = getDBStatus();

    // Sanitize and bound input parameters
    const safeCategory = typeof category === 'string' ? category.slice(0, 100).trim() : null;
    const safeSearch = typeof search === 'string' ? search.slice(0, 100).trim() : null;

    if (dbStatus.connected) {
      const query = {};
      if (safeCategory && safeCategory !== 'ALL') {
        query.category = { $regex: new RegExp(`^${escapeRegex(safeCategory)}$`, 'i') };
      }
      if (safeSearch && safeSearch !== '') {
        const searchRegex = new RegExp(escapeRegex(safeSearch), 'i');
        query.$or = [
          { title: searchRegex },
          { summary: searchRegex },
          { tags: searchRegex },
        ];
      }

      const updates = await TechUpdate.find(query).sort({ publishedAt: -1 }).lean();
      if (updates.length > 0) {
        return res.json({ success: true, count: updates.length, data: updates });
      }
    }

    // In-memory fallback
    let filtered = SEED_TECH_UPDATES;
    if (safeCategory && safeCategory !== 'ALL') {
      filtered = filtered.filter((u) => u.category.toLowerCase() === safeCategory.toLowerCase());
    }
    if (safeSearch && safeSearch !== '') {
      const s = safeSearch.toLowerCase();
      filtered = filtered.filter(
        (u) =>
          u.title.toLowerCase().includes(s) ||
          u.summary.toLowerCase().includes(s) ||
          u.tags?.some((t) => t.toLowerCase().includes(s))
      );
    }

    return res.json({
      success: true,
      count: filtered.length,
      data: filtered,
      source: dbStatus.connected ? 'database' : 'in-memory-seed',
    });
  } catch (error) {
    console.error('[Tech Update Error]:', error);
    return res.status(500).json({ success: false, message: 'Unable to retrieve tech updates.' });
  }
};

export const getTechUpdateById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || typeof id !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid update ID.' });
    }

    const cleanId = id.slice(0, 100).trim();
    const dbStatus = getDBStatus();

    if (dbStatus.connected && mongoose.Types.ObjectId.isValid(cleanId)) {
      const update = await TechUpdate.findById(cleanId);
      if (update) {
        return res.json({ success: true, data: update });
      }
    }

    const found = SEED_TECH_UPDATES.find((u, i) => String(i) === cleanId || u.title.includes(cleanId));
    if (found) {
      return res.json({ success: true, data: found });
    }

    return res.status(404).json({ success: false, message: 'Tech update not found' });
  } catch (error) {
    console.error('[Tech Update ID Error]:', error);
    return res.status(500).json({ success: false, message: 'Unable to retrieve tech update.' });
  }
};

export const triggerTechSync = async (req, res) => {
  try {
    await syncTechUpdatesWithGemini();
    return res.json({ success: true, message: 'Tech updates synchronized with Gemini AI' });
  } catch (error) {
    console.error('[Tech Sync Error]:', error);
    return res.status(500).json({ success: false, message: 'Unable to sync tech updates.' });
  }
};
