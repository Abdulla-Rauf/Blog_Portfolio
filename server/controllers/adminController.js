import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { BlogPost } from '../models/Blog.js';
import { TechUpdate } from '../models/TechUpdate.js';
import { ContactMessage } from '../models/ContactMessage.js';
import {
  summarizeWithAI,
  generateTagsAI,
  generateArticleAI,
  improveContentAI,
} from '../services/geminiService.js';
import { getDBStatus } from '../config/db.js';
import { seedBlogs } from '../services/seedData.js';
import { SEED_TECH_UPDATES } from '../services/techUpdateCollector.js';

const generateToken = (id, email, role) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured on server');
  }
  return jwt.sign({ id, email, role }, secret, { algorithm: 'HS256', expiresIn: '7d' });
};

/**
 * 1. Admin Login
 */
export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please enter email and password' });
    }

    const defaultEmail = (process.env.ADMIN_EMAIL || 'admin@abdullarauf.dev').toLowerCase();
    const defaultPass = process.env.ADMIN_PASSWORD || 'AdminSecurePassword2026!';

    const dbStatus = getDBStatus();
    let authenticatedUser = null;

    if (dbStatus.connected) {
      const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
      if (user && (await user.matchPassword(password))) {
        authenticatedUser = user;
      }
    }

    // Fallback or initial bootstrapping for environment-configured admin
    if (!authenticatedUser) {
      if (email.toLowerCase() === defaultEmail && password === defaultPass) {
        if (dbStatus.connected) {
          try {
            const existing = await User.findOne({ email: defaultEmail }).select('+password');
            if (!existing) {
              const newUser = new User({
                name: 'Abdulla Rauf',
                email: defaultEmail,
                password: defaultPass,
                role: 'admin',
              });
              await newUser.save();
              authenticatedUser = newUser;
            } else if (await existing.matchPassword(password)) {
              authenticatedUser = existing;
            }
          } catch (seedErr) {
            console.warn('[Admin User Sync Notice]:', seedErr.message);
          }
        }

        if (!authenticatedUser) {
          authenticatedUser = {
            _id: 'default-admin-id',
            name: 'Abdulla Rauf',
            email: defaultEmail,
            role: 'admin',
          };
        }
      }
    }

    if (!authenticatedUser) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials' });
    }

    const token = generateToken(authenticatedUser._id, authenticatedUser.email, authenticatedUser.role);

    return res.json({
      success: true,
      message: 'Admin authentication successful',
      token,
      user: {
        id: authenticatedUser._id,
        name: authenticatedUser.name,
        email: authenticatedUser.email,
        role: authenticatedUser.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * 2. Dashboard Analytics & Statistics
 */
export const getDashboardStats = async (req, res) => {
  try {
    const dbStatus = getDBStatus();

    let totalBlogs = 3;
    let totalTechUpdates = 5;
    let publishedPosts = 3;
    let draftPosts = 0;
    let recentActivity = [];

    if (dbStatus.connected) {
      [totalBlogs, totalTechUpdates, publishedPosts, draftPosts] = await Promise.all([
        BlogPost.countDocuments(),
        TechUpdate.countDocuments(),
        BlogPost.countDocuments({ status: 'published' }),
        BlogPost.countDocuments({ status: 'draft' }),
      ]);

      const [recentBlogs, recentUpdates, recentContacts] = await Promise.all([
        BlogPost.find().sort({ createdAt: -1 }).limit(3).select('title category publishedAt status'),
        TechUpdate.find().sort({ createdAt: -1 }).limit(3).select('title category source publishedAt status'),
        ContactMessage.find().sort({ createdAt: -1 }).limit(3).select('name email subject createdAt'),
      ]);

      recentActivity = [
        ...recentBlogs.map((b) => ({ type: 'blog', title: b.title, meta: b.category, date: b.publishedAt })),
        ...recentUpdates.map((u) => ({ type: 'tech-update', title: u.title, meta: u.source, date: u.publishedAt })),
        ...recentContacts.map((c) => ({ type: 'contact', title: `Message from ${c.name}`, meta: c.subject, date: c.createdAt })),
      ].sort((a, b) => new Date(b.date) - new Date(a.date));
    } else {
      recentActivity = [
        { type: 'blog', title: 'Architecting High-Concurrency IoT Mobile Apps', meta: 'Flutter', date: new Date() },
        { type: 'tech-update', title: 'Gemini 2.0 Flash Multimodal Streaming', meta: 'Google AI Studio', date: new Date() },
        { type: 'contact', title: 'Message from Recruitment Partner', meta: 'Mobile Lead Role', date: new Date() },
      ];
    }

    return res.json({
      success: true,
      data: {
        totalBlogs,
        totalTechUpdates,
        publishedPosts,
        draftPosts,
        recentActivity,
        dbConnected: dbStatus.connected,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * 3. Blog Management: Create, Edit, Delete, Publish/Unpublish
 */
export const createBlogPost = async (req, res) => {
  try {
    const { title, slug, excerpt, content, category, tags, coverImage, publishedAt, status } = req.body;

    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required' });
    }

    const finalSlug = slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const newPost = await BlogPost.create({
      title,
      slug: finalSlug,
      excerpt: excerpt || content.substring(0, 150) + '...',
      content,
      category: category || 'Flutter',
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map((t) => t.trim()) : []),
      coverImage,
      publishedAt: publishedAt || new Date(),
      status: status || 'published',
      aiGenerated: false,
    });

    return res.status(201).json({ success: true, message: 'Blog post created', data: newPost });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBlogPost = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (updateData.tags && typeof updateData.tags === 'string') {
      updateData.tags = updateData.tags.split(',').map((t) => t.trim());
    }

    const updated = await BlogPost.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    return res.json({ success: true, message: 'Blog post updated', data: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBlogPost = async (req, res) => {
  try {
    const { id } = req.params;
    await BlogPost.findByIdAndDelete(id);
    return res.json({ success: true, message: 'Blog post deleted' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const togglePublishBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await BlogPost.findById(id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    post.status = post.status === 'published' ? 'draft' : 'published';
    await post.save();

    return res.json({
      success: true,
      message: `Post ${post.status === 'published' ? 'published' : 'moved to draft'}`,
      data: post,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * 4. Tech Update Management: Approve, Edit Summary, Publish, Delete
 */
export const updateTechUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { summary, keyTakeaways, category, tags, approved, status } = req.body;

    const updated = await TechUpdate.findByIdAndUpdate(
      id,
      {
        ...(summary && { summary }),
        ...(keyTakeaways && { keyTakeaways }),
        ...(category && { category }),
        ...(tags && { tags }),
        ...(approved !== undefined && { approved }),
        ...(status && { status }),
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Tech update not found' });
    }

    return res.json({ success: true, message: 'Tech update updated', data: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteTechUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    await TechUpdate.findByIdAndDelete(id);
    return res.json({ success: true, message: 'Tech update deleted' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * 5. Gemini AI Tools (Backend execution only)
 */
export const toolGenerateSummary = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required' });
    }
    const result = await summarizeWithAI(title, content);
    return res.json({ success: true, data: result });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const toolGenerateTags = async (req, res) => {
  try {
    const { title, content, category } = req.body;
    const tags = await generateTagsAI(title || '', content || '', category || 'Flutter');
    return res.json({ success: true, data: tags });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const toolGenerateArticle = async (req, res) => {
  try {
    const { topic, category } = req.body;
    if (!topic) {
      return res.status(400).json({ success: false, message: 'Topic is required' });
    }
    const article = await generateArticleAI(topic, category || 'Flutter');
    return res.json({ success: true, data: article });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const toolImproveContent = async (req, res) => {
  try {
    const { content, instruction } = req.body;
    if (!content) {
      return res.status(400).json({ success: false, message: 'Content is required' });
    }
    const improved = await improveContentAI(content, instruction);
    return res.json({ success: true, data: improved });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * 6. Get All Blogs for Admin (draft & published)
 */
export const getAdminBlogs = async (req, res) => {
  try {
    const dbStatus = getDBStatus();
    if (dbStatus.connected) {
      const blogs = await BlogPost.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: blogs.length, data: blogs });
    }
    return res.json({ success: true, count: seedBlogs.length, data: seedBlogs });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * 7. Get All Tech Updates for Admin (approved & pending)
 */
export const getAdminTechUpdates = async (req, res) => {
  try {
    const dbStatus = getDBStatus();
    if (dbStatus.connected) {
      const updates = await TechUpdate.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: updates.length, data: updates });
    }
    return res.json({ success: true, count: SEED_TECH_UPDATES.length, data: SEED_TECH_UPDATES });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

