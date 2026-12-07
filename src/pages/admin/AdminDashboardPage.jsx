import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Radio,
  Sparkles,
  LogOut,
  Plus,
  RefreshCw,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  ExternalLink,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Database,
  ArrowUpRight,
  Wand2,
  Tag,
  Copy,
  Check,
  AlertCircle,
  X,
} from 'lucide-react';
import {
  getAdminStats,
  getAdminBlogs,
  getAdminTechUpdates,
  createAdminBlog,
  updateAdminBlog,
  deleteAdminBlog,
  togglePublishBlog,
  updateAdminTechUpdate,
  deleteAdminTechUpdate,
  geminiToolGenerateSummary,
  geminiToolGenerateTags,
  geminiToolGenerateArticle,
  geminiToolImproveContent,
  adminLogout,
} from '../../services/adminApi';
import { triggerLiveTechSync } from '../../services/api';

const BLOG_CATEGORIES = [
  'Flutter',
  'Dart',
  'React',
  'MERN',
  'Node.js',
  'MongoDB',
  'Firebase',
  'AI',
  'Gemini',
  'OpenAI',
  'IoT',
  'Mobile Development',
  'Cloud',
  'DevOps',
  'Cybersecurity',
];

const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const [stats, setStats] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [techUpdates, setTechUpdates] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [loadingUpdates, setLoadingUpdates] = useState(true);
  const [notification, setNotification] = useState(null);

  const [blogSearch, setBlogSearch] = useState('');
  const [blogCategoryFilter, setBlogCategoryFilter] = useState('ALL');
  const [updateCategoryFilter, setUpdateCategoryFilter] = useState('ALL');

  const [blogModalOpen, setBlogModalOpen] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'Flutter',
    tags: '',
    coverImage: '',
    publishedAt: new Date().toISOString().substring(0, 10),
    status: 'published',
  });
  const [savingBlog, setSavingBlog] = useState(false);

  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [editingUpdate, setEditingUpdate] = useState(null);
  const [updateForm, setUpdateForm] = useState({
    summary: '',
    keyTakeaways: '',
    category: 'Flutter',
    tags: '',
    approved: true,
    status: 'published',
  });
  const [savingUpdate, setSavingUpdate] = useState(false);

  const [aiGeneratingSummary, setAiGeneratingSummary] = useState(false);
  const [aiGeneratingTags, setAiGeneratingTags] = useState(false);
  const [aiGeneratingArticle, setAiGeneratingArticle] = useState(false);
  const [aiImprovingContent, setAiImprovingContent] = useState(false);
  const [aiPromptTopic, setAiPromptTopic] = useState('');

  const [studioTool, setStudioTool] = useState('article');
  const [studioInputText, setStudioInputText] = useState('');
  const [studioCategory, setStudioCategory] = useState('Flutter');
  const [studioInstruction, setStudioInstruction] = useState('');
  const [studioResult, setStudioResult] = useState(null);
  const [studioLoading, setStudioLoading] = useState(false);
  const [copiedStudio, setCopiedStudio] = useState(false);

  const [syncingUpdates, setSyncingUpdates] = useState(false);

  const showNotify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const fetchStats = async () => {
    try {
      setLoadingStats(true);
      const res = await getAdminStats();
      if (res.success) setStats(res.data);
    } catch (err) {
      console.error('Failed to load stats', err);
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchBlogs = async () => {
    try {
      setLoadingBlogs(true);
      const res = await getAdminBlogs();
      if (res.success) setBlogs(res.data);
    } catch (err) {
      console.error('Failed to load blogs', err);
    } finally {
      setLoadingBlogs(false);
    }
  };

  const fetchTechUpdates = async () => {
    try {
      setLoadingUpdates(true);
      const res = await getAdminTechUpdates();
      if (res.success) setTechUpdates(res.data);
    } catch (err) {
      console.error('Failed to load tech updates', err);
    } finally {
      setLoadingUpdates(false);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchBlogs();
    fetchTechUpdates();
  }, []);

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  const handleOpenCreateBlog = () => {
    setEditingBlogId(null);
    setBlogForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      category: 'Flutter',
      tags: '',
      coverImage:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      publishedAt: new Date().toISOString().substring(0, 10),
      status: 'published',
    });
    setBlogModalOpen(true);
  };

  const handleOpenEditBlog = (post) => {
    setEditingBlogId(post._id || post.id);
    setBlogForm({
      title: post.title || '',
      slug: post.slug || '',
      excerpt: post.excerpt || '',
      content: post.content || '',
      category: post.category || 'Flutter',
      tags: Array.isArray(post.tags) ? post.tags.join(', ') : post.tags || '',
      coverImage: post.coverImage || '',
      publishedAt: post.publishedAt
        ? new Date(post.publishedAt).toISOString().substring(0, 10)
        : new Date().toISOString().substring(0, 10),
      status: post.status || 'published',
    });
    setBlogModalOpen(true);
  };

  const handleTitleChange = (e) => {
    const val = e.target.value;
    const generatedSlug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setBlogForm((prev) => ({
      ...prev,
      title: val,
      slug: !editingBlogId || prev.slug === '' ? generatedSlug : prev.slug,
    }));
  };

  const handleSaveBlog = async (e) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.content) {
      showNotify('Title and content are required.', 'error');
      return;
    }

    setSavingBlog(true);
    try {
      const payload = {
        ...blogForm,
        tags: blogForm.tags
          ? blogForm.tags
              .split(',')
              .map((t) => t.trim())
              .filter(Boolean)
          : [],
      };

      if (editingBlogId) {
        await updateAdminBlog(editingBlogId, payload);
        showNotify('Blog post updated successfully.');
      } else {
        await createAdminBlog(payload);
        showNotify('New blog post published successfully.');
      }
      setBlogModalOpen(false);
      fetchBlogs();
      fetchStats();
    } catch (err) {
      showNotify(err.response?.data?.message || 'Error saving post.', 'error');
    } finally {
      setSavingBlog(false);
    }
  };

  const handleDeleteBlog = async (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      try {
        await deleteAdminBlog(id);
        showNotify('Article deleted.');
        fetchBlogs();
        fetchStats();
      } catch {
        showNotify('Failed to delete blog post.', 'error');
      }
    }
  };

  const handleTogglePublishBlog = async (id) => {
    try {
      const res = await togglePublishBlog(id);
      showNotify(`Status updated to ${res.data?.status || 'updated'}.`);
      fetchBlogs();
      fetchStats();
    } catch {
      showNotify('Failed to toggle publish status.', 'error');
    }
  };

  const handleGeminiGenerateSummary = async () => {
    if (!blogForm.title && !blogForm.content) {
      showNotify('Please enter a Title or Content first.', 'error');
      return;
    }
    setAiGeneratingSummary(true);
    try {
      const res = await geminiToolGenerateSummary(blogForm.title, blogForm.content);
      if (res.success && res.data) {
        setBlogForm((prev) => ({ ...prev, excerpt: res.data.summary || res.data }));
        showNotify('Gemini generated an editorial excerpt.');
      }
    } catch {
      showNotify('Gemini summary generation failed.', 'error');
    } finally {
      setAiGeneratingSummary(false);
    }
  };

  const handleGeminiGenerateTags = async () => {
    setAiGeneratingTags(true);
    try {
      const res = await geminiToolGenerateTags(blogForm.title, blogForm.content, blogForm.category);
      if (res.success && res.data) {
        const generatedTags = Array.isArray(res.data) ? res.data.join(', ') : res.data;
        setBlogForm((prev) => ({ ...prev, tags: generatedTags }));
        showNotify('Gemini generated optimized tags.');
      }
    } catch {
      showNotify('Gemini tags generation failed.', 'error');
    } finally {
      setAiGeneratingTags(false);
    }
  };

  const handleGeminiGenerateArticle = async () => {
    const topic = aiPromptTopic.trim() || blogForm.title;
    if (!topic) {
      showNotify('Please enter a Topic or Title for Gemini to draft.', 'error');
      return;
    }
    setAiGeneratingArticle(true);
    try {
      const res = await geminiToolGenerateArticle(topic, blogForm.category);
      if (res.success && res.data) {
        const d = res.data;
        setBlogForm((prev) => ({
          ...prev,
          title: d.title || prev.title,
          slug: (d.title || prev.title).toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          excerpt: d.excerpt || prev.excerpt,
          content: d.content || prev.content,
          tags: Array.isArray(d.tags) ? d.tags.join(', ') : prev.tags,
        }));
        showNotify('Gemini generated full draft article.');
        setAiPromptTopic('');
      }
    } catch {
      showNotify('Gemini article generation failed.', 'error');
    } finally {
      setAiGeneratingArticle(false);
    }
  };

  const handleGeminiImproveContent = async () => {
    if (!blogForm.content) {
      showNotify('Please provide Content to improve.', 'error');
      return;
    }
    setAiImprovingContent(true);
    try {
      const res = await geminiToolImproveContent(
        blogForm.content,
        'Refine tone for a senior mobile & IoT engineer portfolio. Ensure clear technical terminology and editorial precision.'
      );
      if (res.success && res.data) {
        setBlogForm((prev) => ({ ...prev, content: res.data.improvedContent || res.data }));
        showNotify('Content refined and elevated by Gemini AI.');
      }
    } catch {
      showNotify('Gemini improvement failed.', 'error');
    } finally {
      setAiImprovingContent(false);
    }
  };

  const handleOpenEditUpdate = (item) => {
    setEditingUpdate(item);
    setUpdateForm({
      summary: item.summary || '',
      keyTakeaways: Array.isArray(item.keyTakeaways)
        ? item.keyTakeaways.join('\n')
        : item.keyTakeaways || '',
      category: item.category || 'Flutter',
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags || '',
      approved: item.approved !== undefined ? item.approved : true,
      status: item.status || 'published',
    });
    setUpdateModalOpen(true);
  };

  const handleSaveUpdate = async (e) => {
    e.preventDefault();
    if (!editingUpdate) return;

    setSavingUpdate(true);
    try {
      const payload = {
        summary: updateForm.summary,
        keyTakeaways: updateForm.keyTakeaways
          .split('\n')
          .map((k) => k.trim())
          .filter(Boolean),
        category: updateForm.category,
        tags: updateForm.tags
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        approved: updateForm.approved,
        status: updateForm.status,
      };

      await updateAdminTechUpdate(editingUpdate._id || editingUpdate.id, payload);
      showNotify('Tech update revised successfully.');
      setUpdateModalOpen(false);
      fetchTechUpdates();
      fetchStats();
    } catch {
      showNotify('Failed to update tech update.', 'error');
    } finally {
      setSavingUpdate(false);
    }
  };

  const handleToggleApproveUpdate = async (item) => {
    try {
      const newApproved = !item.approved;
      await updateAdminTechUpdate(item._id || item.id, {
        approved: newApproved,
        status: newApproved ? 'published' : 'draft',
      });
      showNotify(`Update ${newApproved ? 'approved & published' : 'marked as unapproved'}.`);
      fetchTechUpdates();
      fetchStats();
    } catch {
      showNotify('Failed to modify approval state.', 'error');
    }
  };

  const handleDeleteUpdate = async (id, title) => {
    if (window.confirm(`Delete tech update "${title}"?`)) {
      try {
        await deleteAdminTechUpdate(id);
        showNotify('Tech update removed.');
        fetchTechUpdates();
        fetchStats();
      } catch {
        showNotify('Failed to delete tech update.', 'error');
      }
    }
  };

  const handleSyncUpdatesWithAI = async () => {
    setSyncingUpdates(true);
    try {
      await triggerLiveTechSync();
      showNotify('Triggered Gemini AI sync for latest tech updates.');
      setTimeout(() => {
        fetchTechUpdates();
        fetchStats();
      }, 1500);
    } catch {
      showNotify('Sync failed or offline.', 'error');
    } finally {
      setSyncingUpdates(false);
    }
  };

  const handleExecuteStudioTool = async () => {
    if (!studioInputText && studioTool !== 'article') {
      showNotify('Please provide input content for the AI tool.', 'error');
      return;
    }
    setStudioLoading(true);
    setStudioResult(null);
    try {
      let res;
      if (studioTool === 'article') {
        res = await geminiToolGenerateArticle(
          studioInputText || 'Flutter 3.x Performance Optimization',
          studioCategory
        );
      } else if (studioTool === 'summary') {
        res = await geminiToolGenerateSummary('Tech Article', studioInputText);
      } else if (studioTool === 'tags') {
        res = await geminiToolGenerateTags('Tech Topic', studioInputText, studioCategory);
      } else if (studioTool === 'improve') {
        res = await geminiToolImproveContent(
          studioInputText,
          studioInstruction || 'Enhance for senior engineering portfolio.'
        );
      }

      if (res && res.success) {
        setStudioResult(res.data);
        showNotify('Gemini generation complete!');
      } else {
        showNotify('Failed to generate response.', 'error');
      }
    } catch {
      showNotify('Gemini API call failed.', 'error');
    } finally {
      setStudioLoading(false);
    }
  };

  const handleCopyStudioResult = () => {
    if (!studioResult) return;
    const textToCopy =
      typeof studioResult === 'object' ? JSON.stringify(studioResult, null, 2) : String(studioResult);
    navigator.clipboard.writeText(textToCopy);
    setCopiedStudio(true);
    setTimeout(() => setCopiedStudio(false), 2000);
  };

  const filteredBlogs = blogs.filter((b) => {
    const matchesCategory =
      blogCategoryFilter === 'ALL' || b.category.toLowerCase() === blogCategoryFilter.toLowerCase();
    const s = blogSearch.toLowerCase();
    const matchesSearch =
      !s || b.title?.toLowerCase().includes(s) || b.tags?.some((t) => t.toLowerCase().includes(s));
    return matchesCategory && matchesSearch;
  });

  const filteredUpdates = techUpdates.filter((u) => {
    return (
      updateCategoryFilter === 'ALL' || u.category?.toLowerCase() === updateCategoryFilter.toLowerCase()
    );
  });

  const publishedCount = stats?.publishedPosts ?? blogs.filter((b) => b.status === 'published').length;
  const draftCount = stats?.draftPosts ?? blogs.filter((b) => b.status === 'draft').length;

  return (
    <div className="min-h-screen bg-[#F3EFE6] text-[#1D1D1B] flex flex-col selection:bg-[#F6B81D] selection:text-[#1D1D1B]">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -16, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -16, x: '-50%' }}
            className={`fixed top-5 left-1/2 z-50 px-5 py-2.5 border border-[#1D1D1B] font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
              notification.type === 'error'
                ? 'bg-[#EE4B22] text-white'
                : 'bg-[#F6B81D] text-[#1D1D1B]'
            }`}
          >
            {notification.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            )}
            <span>{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Width Notebook Sheet */}
      <div className="w-full flex-1 flex flex-col bg-[#F3EFE6]">
        {/* 5-Cell Swiss Grid Header */}
        <header className="sticky top-0 z-40 grid grid-cols-2 lg:grid-cols-12 border-b border-[#1D1D1B]/20 bg-[#F3EFE6]/95 backdrop-blur-sm">
          {/* Cell 1: Brand */}
          <div className="lg:col-span-3 px-4 sm:px-6 py-3.5 border-r border-[#1D1D1B]/20 flex items-center gap-3">
            <div className="w-8 h-8 bg-[#1D1D1B] text-[#F3EFE6] flex items-center justify-center font-mono text-xs font-bold shrink-0">
              AR
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-base sm:text-lg tracking-tight truncate">
                  abdulla
                </span>
                <span className="bg-[#F27BA5] text-[#1D1D1B] font-mono text-[9px] font-bold uppercase tracking-[0.12em] px-2 py-0.5">
                  ADMIN
                </span>
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E6A61] hidden sm:block">
                NOTEBOOK CMS CONSOLE
              </p>
            </div>
          </div>

          {/* Cell 2: Mode */}
          <div className="hidden lg:flex lg:col-span-3 px-5 py-3.5 border-r border-[#1D1D1B]/20 flex-col justify-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#1D1D1B]">
              PUBLIC NOTEBOOK ENGINE
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
              BLOGS • RADAR • GEMINI STUDIO
            </span>
          </div>

          {/* Cell 3: Database Link */}
          <div className="hidden lg:flex lg:col-span-2 px-5 py-3.5 border-r border-[#1D1D1B]/20 items-center gap-2">
            <Database className={`w-3.5 h-3.5 ${stats?.dbConnected ? 'text-[#2E9E5B]' : 'text-[#F6B81D]'}`} />
            <div className="flex flex-col">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D1D1B]">
                {stats?.dbConnected ? 'ATLAS ONLINE' : 'MEMORY SEED'}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E6A61]">
                DATA STORE
              </span>
            </div>
          </div>

          {/* Cell 4: Quick New Entry */}
          <div className="hidden lg:flex lg:col-span-2 px-4 py-3.5 border-r border-[#1D1D1B]/20 items-center justify-center">
            <button
              type="button"
              onClick={handleOpenCreateBlog}
              className="w-full py-1.5 px-3 bg-[#F6B81D] hover:bg-[#F27BA5] border border-[#1D1D1B]/30 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#1D1D1B] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              New Note
            </button>
          </div>

          {/* Cell 5: Site + Logout */}
          <div className="lg:col-span-2 px-4 sm:px-5 py-3.5 flex items-center justify-end gap-2">
            <Link
              to="/"
              target="_blank"
              className="rounded-full border border-[#1D1D1B] bg-white hover:bg-[#1D1D1B] hover:text-[#F3EFE6] px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-1 transition-colors"
            >
              <span>Site</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full border border-[#1D1D1B] bg-[#EE4B22] hover:bg-[#1D1D1B] text-white px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span className="hidden sm:inline">Exit</span>
            </button>
          </div>
        </header>

        {/* Sub-Bar: Hairline Section Navigation Tabs */}
        <nav className="border-b border-[#1D1D1B]/20 bg-[#EAE3D5] px-4 sm:px-6 flex items-center justify-between gap-4 overflow-x-auto scrollbar-none">
          <div className="flex items-stretch">
            {[
              { id: 'overview', label: 'Overview', code: '01', icon: LayoutDashboard },
              { id: 'blogs', label: 'Blogs Ledger', code: '02', icon: FileText, count: blogs.length },
              { id: 'tech-updates', label: 'Tech Radar', code: '03', icon: Radio, count: techUpdates.length },
              { id: 'gemini-studio', label: 'Gemini Studio', code: '04', icon: Sparkles, badge: 'AI' },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-5 py-3.5 border-r border-[#1D1D1B]/15 font-mono text-[11px] font-bold uppercase tracking-[0.12em] inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#1D1D1B] text-[#F3EFE6]'
                      : 'bg-transparent text-[#1D1D1B] hover:bg-[#DDD6C7]'
                  }`}
                >
                  <span className="opacity-50 text-[10px]">{tab.code}</span>
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] ${
                        isActive ? 'bg-[#F6B81D] text-[#1D1D1B]' : 'bg-white border border-[#1D1D1B]/20 text-[#1D1D1B]'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                  {tab.badge && (
                    <span className="px-1.5 py-0.5 bg-[#EE4B22] text-white text-[9px]">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              fetchStats();
              fetchBlogs();
              fetchTechUpdates();
              showNotify('Synced dashboard data.');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#1D1D1B]/25 hover:bg-[#1D1D1B] hover:text-[#F3EFE6] font-mono text-[10px] uppercase tracking-[0.12em] transition-colors cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3 h-3" />
            Refresh
          </button>
        </nav>

        {/* Main Workspace Content */}
        <main className="flex-1 p-5 sm:p-8 lg:p-10 space-y-8">
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              {/* Overview Heading */}
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1D1D1B]/20 pb-6">
                <div>
                  <span className="inline-block bg-[#F6B81D] text-[#1D1D1B] font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 mb-3">
                    DATABASE OVERVIEW
                  </span>
                  <h1 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-[-0.02em]">
                    CREATIVE{' '}
                    <span className="font-serif italic font-semibold lowercase">operations</span>{' '}
                    INDEX
                  </h1>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#6E6A61]">
                  LIVE METRICS ACROSS ARTICLES, RADAR &amp; DRAFTS
                </p>
              </div>

              {/* 4-Color TAPER KPI Band */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#1D1D1B]/20">
                <div className="bg-[#F27BA5] p-6 border-b sm:border-b-0 sm:border-r border-[#1D1D1B]/20 flex flex-col justify-between min-h-[168px]">
                  <div className="flex items-start justify-between">
                    <span className="font-display font-bold text-3xl leading-none text-[#1D1D1B]">A</span>
                    <FileText className="w-4 h-4 text-[#1D1D1B]" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-4xl text-[#1D1D1B]">
                      {loadingStats ? '—' : stats?.totalBlogs ?? blogs.length}
                    </div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1D1D1B] mt-1">
                      TOTAL ARTICLES IN LEDGER
                    </div>
                  </div>
                </div>

                <div className="bg-[#F6B81D] p-6 border-b lg:border-b-0 lg:border-r border-[#1D1D1B]/20 flex flex-col justify-between min-h-[168px]">
                  <div className="flex items-start justify-between">
                    <span className="font-display font-bold text-3xl leading-none text-[#1D1D1B]">P</span>
                    <CheckCircle2 className="w-4 h-4 text-[#1D1D1B]" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-4xl text-[#1D1D1B]">
                      {loadingStats ? '—' : publishedCount}
                    </div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1D1D1B] mt-1">
                      PUBLISHED ON PORTFOLIO
                    </div>
                  </div>
                </div>

                <div className="bg-[#EE4B22] p-6 border-b sm:border-b-0 sm:border-r border-[#1D1D1B]/20 flex flex-col justify-between min-h-[168px]">
                  <div className="flex items-start justify-between">
                    <span className="font-display font-bold text-3xl leading-none text-[#1D1D1B]">R</span>
                    <Radio className="w-4 h-4 text-[#1D1D1B]" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-4xl text-[#1D1D1B]">
                      {loadingStats ? '—' : stats?.totalTechUpdates ?? techUpdates.length}
                    </div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#1D1D1B] mt-1">
                      TECH RADAR BRIEFINGS
                    </div>
                  </div>
                </div>

                <div className="bg-[#1885D8] p-6 text-white flex flex-col justify-between min-h-[168px]">
                  <div className="flex items-start justify-between">
                    <span className="font-display font-bold text-3xl leading-none">D</span>
                    <Clock className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-4xl">
                      {loadingStats ? '—' : draftCount}
                    </div>
                    <div className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/90 mt-1">
                      UNFINISHED DRAFTS
                    </div>
                  </div>
                </div>
              </div>

              {/* Split Activity Log + Taped Command Shortcuts */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Activity Ledger */}
                <div className="lg:col-span-8 bg-white border border-[#1D1D1B]/20 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#1D1D1B]/15">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
                          LOGBOOK STREAM
                        </span>
                        <h2 className="font-display font-bold text-xl uppercase tracking-tight">
                          Recent Activity
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          fetchStats();
                          fetchBlogs();
                          fetchTechUpdates();
                        }}
                        className="w-9 h-9 rounded-full border border-[#1D1D1B]/30 hover:bg-[#1D1D1B] hover:text-[#F3EFE6] flex items-center justify-center transition-colors cursor-pointer"
                        title="Refresh activity"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="divide-y divide-[#1D1D1B]/15">
                      {stats?.recentActivity && stats.recentActivity.length > 0 ? (
                        stats.recentActivity.map((act, i) => (
                          <div key={i} className="py-3.5 flex items-center justify-between gap-4">
                            <div className="min-w-0">
                              <p className="font-display font-semibold text-sm text-[#1D1D1B] truncate">
                                {act.title}
                              </p>
                              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E6A61] mt-0.5">
                                {act.type} &bull; {act.meta}
                              </p>
                            </div>
                            <span className="font-mono text-[10px] font-bold uppercase text-[#EE4B22] shrink-0 bg-[#F3EFE6] px-2.5 py-1 border border-[#1D1D1B]/15">
                              {act.date ? new Date(act.date).toLocaleDateString() : 'Recent'}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className="py-10 text-center font-mono text-xs text-[#6E6A61]">
                          No recent activity logged yet.
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Taped Putty Note Shortcuts */}
                <div className="lg:col-span-4 notebook-tape bg-[#DDD6C7] border border-[#1D1D1B]/25 p-6 relative flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
                      QUICK ACTIONS
                    </span>
                    <h2 className="font-display font-bold text-xl uppercase tracking-tight mb-5">
                      Command Shortcuts
                    </h2>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={handleOpenCreateBlog}
                        className="w-full py-3 px-4 bg-[#1D1D1B] hover:bg-[#EE4B22] text-[#F3EFE6] font-mono text-[11px] font-bold uppercase tracking-[0.12em] flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Plus className="w-4 h-4" /> Write New Article
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={handleSyncUpdatesWithAI}
                        disabled={syncingUpdates}
                        className="w-full py-3 px-4 bg-white hover:bg-[#F6B81D] border border-[#1D1D1B]/30 text-[#1D1D1B] font-mono text-[11px] font-bold uppercase tracking-[0.12em] flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <RefreshCw className={`w-4 h-4 ${syncingUpdates ? 'animate-spin' : ''}`} />
                          {syncingUpdates ? 'Syncing Radar...' : 'Sync Tech Radar AI'}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveTab('gemini-studio')}
                        className="w-full py-3 px-4 bg-white hover:bg-[#F27BA5] border border-[#1D1D1B]/30 text-[#1D1D1B] font-mono text-[11px] font-bold uppercase tracking-[0.12em] flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Sparkles className="w-4 h-4" /> Open Gemini Studio
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-6 pt-4 border-t border-[#1D1D1B]/15 font-serif italic text-xs text-[#1D1D1B]">
                    &ldquo;Ideas are cheap. Shipping clean notes is everything.&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: BLOGS LEDGER */}
          {activeTab === 'blogs' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1D1D1B]/20 pb-6">
                <div>
                  <span className="inline-block bg-[#F27BA5] text-[#1D1D1B] font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 mb-2">
                    PUBLICATIONS
                  </span>
                  <h1 className="font-display font-bold text-3xl uppercase tracking-tight">
                    Articles &amp;{' '}
                    <span className="font-serif italic font-semibold lowercase">field notes</span>
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={handleOpenCreateBlog}
                  className="py-2.5 px-5 bg-[#1D1D1B] hover:bg-[#EE4B22] text-[#F3EFE6] font-mono text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Create Article
                </button>
              </div>

              {/* Filter & Search Bar */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-[#EAE3D5] border border-[#1D1D1B]/20 p-4">
                <div className="md:col-span-7 relative">
                  <Search className="w-4 h-4 text-[#6E6A61] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={blogSearch}
                    onChange={(e) => setBlogSearch(e.target.value)}
                    placeholder="Search title or tags..."
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs focus:outline-none focus:border-[#1D1D1B]"
                  />
                </div>
                <div className="md:col-span-5">
                  <select
                    value={blogCategoryFilter}
                    onChange={(e) => setBlogCategoryFilter(e.target.value)}
                    className="w-full py-2.5 px-3 bg-white border border-[#1D1D1B]/25 font-mono text-xs font-bold uppercase focus:outline-none focus:border-[#1D1D1B]"
                  >
                    <option value="ALL">ALL CATEGORIES ({blogs.length})</option>
                    {BLOG_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Blogs Table / Cards */}
              {loadingBlogs ? (
                <div className="p-12 text-center bg-white border border-[#1D1D1B]/20 font-mono text-xs uppercase text-[#6E6A61]">
                  Loading notebook articles...
                </div>
              ) : filteredBlogs.length === 0 ? (
                <div className="p-12 text-center bg-white border border-[#1D1D1B]/20 font-mono text-xs uppercase text-[#6E6A61]">
                  No articles match the active filter.
                </div>
              ) : (
                <div className="bg-white border border-[#1D1D1B]/20 divide-y divide-[#1D1D1B]/15">
                  {filteredBlogs.map((post) => {
                    const id = post._id || post.id;
                    const isPublished = post.status === 'published';
                    return (
                      <div
                        key={id}
                        className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#F3EFE6]/50 transition-colors"
                      >
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="bg-[#F6B81D] text-[#1D1D1B] font-mono text-[10px] font-bold uppercase px-2 py-0.5">
                              {post.category}
                            </span>
                            <span
                              className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border ${
                                isPublished
                                  ? 'bg-[#2E9E5B]/15 border-[#2E9E5B] text-[#2E9E5B]'
                                  : 'bg-[#DDD6C7] border-[#1D1D1B]/30 text-[#1D1D1B]'
                              }`}
                            >
                              {post.status}
                            </span>
                            <span className="font-mono text-[10px] text-[#6E6A61]">
                              {post.publishedAt
                                ? new Date(post.publishedAt).toLocaleDateString()
                                : 'Unscheduled'}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-lg text-[#1D1D1B] truncate">
                            {post.title}
                          </h3>
                          <p className="text-xs text-[#6E6A61] line-clamp-1">{post.excerpt}</p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleTogglePublishBlog(id)}
                            className="px-3 py-1.5 bg-[#F3EFE6] hover:bg-[#F6B81D] border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            title="Toggle publish status"
                          >
                            {isPublished ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                            {isPublished ? 'Unpublish' : 'Publish'}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleOpenEditBlog(post)}
                            className="px-3 py-1.5 bg-white hover:bg-[#1D1D1B] hover:text-[#F3EFE6] border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteBlog(id, post.title)}
                            className="px-3 py-1.5 bg-white hover:bg-[#EE4B22] hover:text-white border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 3: TECH RADAR UPDATES */}
          {activeTab === 'tech-updates' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1D1D1B]/20 pb-6">
                <div>
                  <span className="inline-block bg-[#EE4B22] text-white font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 mb-2">
                    RADAR DISPATCHES
                  </span>
                  <h1 className="font-display font-bold text-3xl uppercase tracking-tight">
                    Live{' '}
                    <span className="font-serif italic font-semibold lowercase">ecosystem</span>{' '}
                    Signals
                  </h1>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    value={updateCategoryFilter}
                    onChange={(e) => setUpdateCategoryFilter(e.target.value)}
                    className="py-2 px-3 bg-white border border-[#1D1D1B]/25 font-mono text-xs font-bold uppercase"
                  >
                    <option value="ALL">ALL STACKS</option>
                    {['Flutter', 'Dart', 'AI', 'Gemini', 'IoT', 'React', 'Node.js'].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={handleSyncUpdatesWithAI}
                    disabled={syncingUpdates}
                    className="py-2 px-4 bg-[#1D1D1B] hover:bg-[#1885D8] text-[#F3EFE6] font-mono text-xs font-bold uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${syncingUpdates ? 'animate-spin' : ''}`} />
                    {syncingUpdates ? 'Syncing...' : 'AI Sync'}
                  </button>
                </div>
              </div>

              {loadingUpdates ? (
                <div className="p-12 text-center bg-white border border-[#1D1D1B]/20 font-mono text-xs uppercase text-[#6E6A61]">
                  Loading radar feed...
                </div>
              ) : filteredUpdates.length === 0 ? (
                <div className="p-12 text-center bg-white border border-[#1D1D1B]/20 font-mono text-xs uppercase text-[#6E6A61]">
                  No tech radar dispatches found.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredUpdates.map((item) => {
                    const id = item._id || item.id;
                    return (
                      <div
                        key={id}
                        className="bg-white border border-[#1D1D1B]/20 p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="bg-[#1885D8] text-white font-mono text-[10px] font-bold uppercase px-2 py-0.5">
                              {item.category || 'TECH'}
                            </span>
                            <span
                              className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border ${
                                item.approved
                                  ? 'bg-[#2E9E5B]/15 border-[#2E9E5B] text-[#2E9E5B]'
                                  : 'bg-[#F6B81D]/30 border-[#1D1D1B]/30 text-[#1D1D1B]'
                              }`}
                            >
                              {item.approved ? 'APPROVED' : 'PENDING'}
                            </span>
                          </div>

                          <h3 className="font-display font-bold text-base text-[#1D1D1B] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#6E6A61] leading-relaxed line-clamp-3">
                            {item.summary}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-[#1D1D1B]/15 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleToggleApproveUpdate(item)}
                              className="px-2.5 py-1.5 bg-[#F3EFE6] hover:bg-[#F6B81D] border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1 cursor-pointer"
                            >
                              {item.approved ? (
                                <XCircle className="w-3.5 h-3.5" />
                              ) : (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              )}
                              {item.approved ? 'Hide' : 'Approve'}
                            </button>

                            <button
                              type="button"
                              onClick={() => handleOpenEditUpdate(item)}
                              className="px-2.5 py-1.5 bg-white hover:bg-[#1D1D1B] hover:text-[#F3EFE6] border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" /> Edit
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDeleteUpdate(id, item.title)}
                              className="px-2.5 py-1.5 bg-white hover:bg-[#EE4B22] hover:text-white border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {item.sourceUrl && (
                            <a
                              href={item.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-mono text-[10px] uppercase text-[#1885D8] hover:underline inline-flex items-center gap-1"
                            >
                              Source <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}

          {/* TAB 4: GEMINI STUDIO */}
          {activeTab === 'gemini-studio' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="border-b border-[#1D1D1B]/20 pb-6">
                <span className="inline-block bg-[#1885D8] text-white font-mono text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 mb-2">
                  GENERATIVE WORKBENCH
                </span>
                <h1 className="font-display font-bold text-3xl uppercase tracking-tight">
                  Gemini{' '}
                  <span className="font-serif italic font-semibold lowercase">editorial</span> Studio
                </h1>
              </div>

              <div className="bg-white border border-[#1D1D1B]/20 p-6 space-y-6">
                {/* Tool Selector Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#1D1D1B]/20">
                  {[
                    { id: 'article', label: 'Draft Article', icon: FileText, color: 'bg-[#F27BA5]' },
                    { id: 'summary', label: 'Excerpt Summary', icon: Sparkles, color: 'bg-[#F6B81D]' },
                    { id: 'tags', label: 'Extract Tags', icon: Tag, color: 'bg-[#EE4B22]' },
                    { id: 'improve', label: 'Polish Prose', icon: Wand2, color: 'bg-[#1885D8]' },
                  ].map((t, idx) => {
                    const Icon = t.icon;
                    const isCur = studioTool === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setStudioTool(t.id);
                          setStudioResult(null);
                        }}
                        className={`p-3.5 font-mono text-xs font-bold uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                          idx < 3 ? 'border-b lg:border-b-0 lg:border-r border-[#1D1D1B]/20' : ''
                        } ${
                          isCur
                            ? `${t.color} ${t.id === 'improve' ? 'text-white' : 'text-[#1D1D1B]'}`
                            : 'bg-[#F3EFE6] text-[#1D1D1B] hover:bg-[#EAE3D5]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{t.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Workbench Inputs */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-8">
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6E6A61] mb-2">
                      Prompt Topic or Source Draft
                    </label>
                    <textarea
                      rows={studioTool === 'article' ? 4 : 6}
                      value={studioInputText}
                      onChange={(e) => setStudioInputText(e.target.value)}
                      placeholder="Enter topic (e.g., Flutter MQTT Clean Architecture) or draft text for Gemini..."
                      className="w-full bg-[#F3EFE6]/60 border border-[#1D1D1B]/25 p-4 font-mono text-xs text-[#1D1D1B] focus:outline-none focus:border-[#1D1D1B] focus:bg-white"
                    />
                  </div>

                  <div className="lg:col-span-4 space-y-4">
                    <div>
                      <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6E6A61] mb-2">
                        Stack Category
                      </label>
                      <select
                        value={studioCategory}
                        onChange={(e) => setStudioCategory(e.target.value)}
                        className="w-full bg-[#F3EFE6]/60 border border-[#1D1D1B]/25 p-2.5 font-mono text-xs font-bold focus:outline-none focus:border-[#1D1D1B]"
                      >
                        {BLOG_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    {studioTool === 'improve' && (
                      <div>
                        <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6E6A61] mb-2">
                          Editorial Instruction
                        </label>
                        <input
                          type="text"
                          value={studioInstruction}
                          onChange={(e) => setStudioInstruction(e.target.value)}
                          placeholder="Tone / Target audience..."
                          className="w-full bg-[#F3EFE6]/60 border border-[#1D1D1B]/25 p-2.5 font-mono text-xs focus:outline-none focus:border-[#1D1D1B]"
                        />
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleExecuteStudioTool}
                      disabled={studioLoading}
                      className="w-full py-3.5 px-4 bg-[#1D1D1B] hover:bg-[#EE4B22] disabled:opacity-60 text-[#F3EFE6] font-mono text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      {studioLoading ? 'Generating...' : 'Run Gemini'}
                    </button>
                  </div>
                </div>

                {/* Output Sheet */}
                {studioResult && (
                  <div className="bg-[#1D1D1B] text-[#F3EFE6] border border-[#1D1D1B] p-5 space-y-3">
                    <div className="flex items-center justify-between border-b border-white/15 pb-3 font-mono text-xs font-bold">
                      <span className="text-[#F6B81D] uppercase tracking-wider">
                        GEMINI OUTPUT SHEET
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyStudioResult}
                        className="px-3 py-1 bg-[#F3EFE6] hover:bg-[#F6B81D] text-[#1D1D1B] text-[10px] font-bold uppercase inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedStudio ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        {copiedStudio ? 'COPIED' : 'COPY'}
                      </button>
                    </div>
                    <pre className="font-mono text-xs whitespace-pre-wrap max-h-80 overflow-y-auto leading-relaxed">
                      {typeof studioResult === 'object'
                        ? JSON.stringify(studioResult, null, 2)
                        : String(studioResult)}
                    </pre>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </main>

        {/* Bottom Hairline Footer Strip */}
        <footer className="border-t border-[#1D1D1B]/20 px-6 py-3.5 bg-[#EAE3D5] flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
            ABDULLA.DEV — ADMIN NOTEBOOK CONSOLE
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6A61]">
            VERSION 4.0 • PUBLIC NOTEBOOK ARCHITECTURE
          </span>
        </footer>
      </div>

      {/* CREATE / EDIT BLOG MODAL */}
      <AnimatePresence>
        {blogModalOpen && (
          <div className="fixed inset-0 z-50 bg-[#1D1D1B]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-[#F3EFE6] border border-[#1D1D1B] w-full max-w-4xl max-h-[92vh] overflow-y-auto"
            >
              <div className="sticky top-0 z-10 bg-[#EAE3D5] border-b border-[#1D1D1B]/20 px-6 py-4 flex items-center justify-between">
                <div>
                  <span className="bg-[#F6B81D] text-[#1D1D1B] font-mono text-[9px] font-bold uppercase tracking-[0.14em] px-2 py-0.5">
                    {editingBlogId ? 'EDIT NOTE' : 'NEW NOTE'}
                  </span>
                  <h2 className="font-display font-bold text-xl uppercase mt-1">
                    {editingBlogId ? 'Edit Article Ledger' : 'Compose Article'}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setBlogModalOpen(false)}
                  className="w-9 h-9 rounded-full border border-[#1D1D1B]/30 bg-white hover:bg-[#1D1D1B] hover:text-[#F3EFE6] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveBlog} className="p-6 space-y-5">
                {/* Gemini Quick Assistant Bar */}
                <div className="bg-[#DDD6C7] border border-[#1D1D1B]/25 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#EE4B22]" /> Gemini Copilot Assist
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleGeminiGenerateSummary}
                        disabled={aiGeneratingSummary}
                        className="px-2.5 py-1 bg-white hover:bg-[#F6B81D] border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase cursor-pointer"
                      >
                        {aiGeneratingSummary ? 'Drafting...' : 'AI Excerpt'}
                      </button>
                      <button
                        type="button"
                        onClick={handleGeminiGenerateTags}
                        disabled={aiGeneratingTags}
                        className="px-2.5 py-1 bg-white hover:bg-[#F27BA5] border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase cursor-pointer"
                      >
                        {aiGeneratingTags ? 'Tagging...' : 'AI Tags'}
                      </button>
                      <button
                        type="button"
                        onClick={handleGeminiImproveContent}
                        disabled={aiImprovingContent}
                        className="px-2.5 py-1 bg-white hover:bg-[#1885D8] hover:text-white border border-[#1D1D1B]/25 font-mono text-[10px] font-bold uppercase cursor-pointer"
                      >
                        {aiImprovingContent ? 'Polishing...' : 'Polish Body'}
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={aiPromptTopic}
                      onChange={(e) => setAiPromptTopic(e.target.value)}
                      placeholder="Topic for full Gemini draft (e.g. MQTT vs WebSockets on ESP32)..."
                      className="flex-1 px-3 py-2 bg-white border border-[#1D1D1B]/25 font-mono text-xs focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleGeminiGenerateArticle}
                      disabled={aiGeneratingArticle}
                      className="px-4 py-2 bg-[#1D1D1B] hover:bg-[#EE4B22] text-[#F3EFE6] font-mono text-[10px] font-bold uppercase shrink-0 cursor-pointer"
                    >
                      {aiGeneratingArticle ? 'Generating...' : 'Draft Full Post'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={blogForm.title}
                      onChange={handleTitleChange}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#1D1D1B]/25 text-sm font-display font-semibold focus:outline-none focus:border-[#1D1D1B]"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      value={blogForm.slug}
                      onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs focus:outline-none focus:border-[#1D1D1B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                      Category
                    </label>
                    <select
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs font-bold"
                    >
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                      Status
                    </label>
                    <select
                      value={blogForm.status}
                      onChange={(e) => setBlogForm({ ...blogForm, status: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs font-bold uppercase"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                      Publish Date
                    </label>
                    <input
                      type="date"
                      value={blogForm.publishedAt}
                      onChange={(e) => setBlogForm({ ...blogForm, publishedAt: e.target.value })}
                      className="w-full px-3 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                      Cover Image URL
                    </label>
                    <input
                      type="text"
                      value={blogForm.coverImage}
                      onChange={(e) => setBlogForm({ ...blogForm, coverImage: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      value={blogForm.tags}
                      onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                      placeholder="Flutter, Clean Architecture, MQTT"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                    Excerpt
                  </label>
                  <textarea
                    rows={2}
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#1D1D1B]/25 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] mb-1.5">
                    Markdown Body *
                  </label>
                  <textarea
                    rows={8}
                    required
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    className="w-full px-3.5 py-3 bg-white border border-[#1D1D1B]/25 font-mono text-xs focus:outline-none"
                  />
                </div>

                <div className="pt-4 border-t border-[#1D1D1B]/15 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setBlogModalOpen(false)}
                    className="px-5 py-2.5 bg-white border border-[#1D1D1B]/30 font-mono text-xs font-bold uppercase cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingBlog}
                    className="px-6 py-2.5 bg-[#1D1D1B] hover:bg-[#EE4B22] text-[#F3EFE6] font-mono text-xs font-bold uppercase cursor-pointer"
                  >
                    {savingBlog ? 'Saving...' : editingBlogId ? 'Save Changes' : 'Publish Article'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* EDIT TECH UPDATE MODAL */}
      <AnimatePresence>
        {updateModalOpen && editingUpdate && (
          <div className="fixed inset-0 z-50 bg-[#1D1D1B]/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-[#F3EFE6] border border-[#1D1D1B] w-full max-w-2xl"
            >
              <div className="bg-[#EAE3D5] border-b border-[#1D1D1B]/20 px-6 py-4 flex items-center justify-between">
                <div>
                  <span className="bg-[#1885D8] text-white font-mono text-[9px] font-bold uppercase px-2 py-0.5">
                    RADAR DISPATCH
                  </span>
                  <h2 className="font-display font-bold text-lg uppercase mt-1 truncate max-w-md">
                    {editingUpdate.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setUpdateModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-[#1D1D1B]/30 bg-white hover:bg-[#1D1D1B] hover:text-[#F3EFE6] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSaveUpdate} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] font-bold uppercase mb-1.5">
                      Category
                    </label>
                    <select
                      value={updateForm.category}
                      onChange={(e) => setUpdateForm({ ...updateForm, category: e.target.value })}
                      className="w-full px-3 py-2 bg-white border border-[#1D1D1B]/25 font-mono text-xs font-bold"
                    >
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase cursor-pointer">
                      <input
                        type="checkbox"
                        checked={updateForm.approved}
                        onChange={(e) => setUpdateForm({ ...updateForm, approved: e.target.checked })}
                        className="w-4 h-4 accent-[#1D1D1B]"
                      />
                      Approved on Public Radar
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase mb-1.5">
                    Summary
                  </label>
                  <textarea
                    rows={3}
                    value={updateForm.summary}
                    onChange={(e) => setUpdateForm({ ...updateForm, summary: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#1D1D1B]/25 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase mb-1.5">
                    Key Takeaways (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={updateForm.keyTakeaways}
                    onChange={(e) => setUpdateForm({ ...updateForm, keyTakeaways: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase mb-1.5">
                    Tags (comma separated)
                  </label>
                  <input
                    type="text"
                    value={updateForm.tags}
                    onChange={(e) => setUpdateForm({ ...updateForm, tags: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#1D1D1B]/25 font-mono text-xs focus:outline-none"
                  />
                </div>

                <div className="pt-4 border-t border-[#1D1D1B]/15 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setUpdateModalOpen(false)}
                    className="px-4 py-2 bg-white border border-[#1D1D1B]/30 font-mono text-xs font-bold uppercase cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingUpdate}
                    className="px-5 py-2 bg-[#1D1D1B] hover:bg-[#EE4B22] text-[#F3EFE6] font-mono text-xs font-bold uppercase cursor-pointer"
                  >
                    {savingUpdate ? 'Saving...' : 'Save Dispatch'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboardPage;
