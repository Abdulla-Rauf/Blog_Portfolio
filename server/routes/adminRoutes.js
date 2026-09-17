import express from 'express';
import {
  loginAdmin,
  getDashboardStats,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
  togglePublishBlog,
  updateTechUpdate,
  deleteTechUpdate,
  toolGenerateSummary,
  toolGenerateTags,
  toolGenerateArticle,
  toolImproveContent,
  getAdminBlogs,
  getAdminTechUpdates,
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public auth
router.post('/login', loginAdmin);

// Protected dashboard stats
router.get('/stats', protect, getDashboardStats);

// Protected Blog CRUD
router.get('/blogs', protect, getAdminBlogs);
router.post('/blogs', protect, createBlogPost);
router.put('/blogs/:id', protect, updateBlogPost);
router.delete('/blogs/:id', protect, deleteBlogPost);
router.patch('/blogs/:id/publish', protect, togglePublishBlog);

// Protected Tech Update Management
router.get('/tech-updates', protect, getAdminTechUpdates);
router.put('/tech-updates/:id', protect, updateTechUpdate);
router.delete('/tech-updates/:id', protect, deleteTechUpdate);

// Protected Gemini AI Tools
router.post('/tools/generate-summary', protect, toolGenerateSummary);
router.post('/tools/generate-tags', protect, toolGenerateTags);
router.post('/tools/generate-article', protect, toolGenerateArticle);
router.post('/tools/improve-content', protect, toolImproveContent);

export default router;
