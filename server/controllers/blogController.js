import { BlogPost } from '../models/Blog.js';
import { seedBlogs } from '../services/seedData.js';
import { getDBStatus } from '../config/db.js';

// Helper to escape regex special characters to prevent ReDoS / Regex Injection
const escapeRegex = (string) => {
  return typeof string === 'string' ? string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';
};

export const getBlogs = async (req, res) => {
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
          { excerpt: searchRegex },
          { tags: searchRegex },
        ];
      }

      const blogs = await BlogPost.find(query).sort({ publishedAt: -1 }).lean();
      if (blogs.length > 0) {
        return res.json({ success: true, count: blogs.length, data: blogs });
      }
    }

    // In-memory fallback
    let filtered = seedBlogs;
    if (safeCategory && safeCategory !== 'ALL') {
      filtered = filtered.filter((b) => b.category.toLowerCase() === safeCategory.toLowerCase());
    }
    if (safeSearch && safeSearch !== '') {
      const s = safeSearch.toLowerCase();
      filtered = filtered.filter(
        (b) =>
          b.title.toLowerCase().includes(s) ||
          b.excerpt.toLowerCase().includes(s) ||
          b.tags?.some((t) => t.toLowerCase().includes(s))
      );
    }

    return res.json({
      success: true,
      count: filtered.length,
      data: filtered,
      source: dbStatus.connected ? 'database' : 'in-memory-seed',
    });
  } catch (error) {
    console.error('[Blog Error]:', error);
    return res.status(500).json({ success: false, message: 'Unable to retrieve blog articles.' });
  }
};

export const getBlogBySlug = async (req, res) => {
  try {
    const rawSlug = req.params.slug;
    if (!rawSlug || typeof rawSlug !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid slug parameter.' });
    }
    const slug = rawSlug.slice(0, 150).trim();
    const dbStatus = getDBStatus();

    if (dbStatus.connected) {
      res.set('Cache-Control', 'public, max-age=120, stale-while-revalidate=300');
      const blog = await BlogPost.findOne({ slug }).lean();
      if (blog) {
        return res.json({ success: true, data: blog });
      }
    }

    const found = seedBlogs.find((b) => b.slug === slug);
    if (found) {
      return res.json({ success: true, data: found });
    }

    return res.status(404).json({ success: false, message: 'Article not found' });
  } catch (error) {
    console.error('[Blog Slug Error]:', error);
    return res.status(500).json({ success: false, message: 'Unable to retrieve article.' });
  }
};
