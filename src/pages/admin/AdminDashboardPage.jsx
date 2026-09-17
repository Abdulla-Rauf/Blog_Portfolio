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
  TrendingUp,
  Sliders,
  Send,
  Wand2,
  Tag,
  Copy,
  Check,
  AlertCircle,
  Layers,
  ChevronRight,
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
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'blogs' | 'tech-updates' | 'gemini-studio'

  // Data states
  const [stats, setStats] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [techUpdates, setTechUpdates] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [loadingBlogs, setLoadingBlogs] = useState(true);
  const [loadingUpdates, setLoadingUpdates] = useState(true);
  const [notification, setNotification] = useState(null);

  // Search & Filters
  const [blogSearch, setBlogSearch] = useState('');
  const [blogCategoryFilter, setBlogCategoryFilter] = useState('ALL');
  const [updateCategoryFilter, setUpdateCategoryFilter] = useState('ALL');

  // Blog Modal State (Create or Edit)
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

  // Tech Update Edit Modal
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

  // Gemini AI Tools State inside Blog Modal or Gemini Studio
  const [aiGeneratingSummary, setAiGeneratingSummary] = useState(false);
  const [aiGeneratingTags, setAiGeneratingTags] = useState(false);
  const [aiGeneratingArticle, setAiGeneratingArticle] = useState(false);
  const [aiImprovingContent, setAiImprovingContent] = useState(false);
  const [aiPromptTopic, setAiPromptTopic] = useState('');

  // Standalone Gemini Studio State
  const [studioTool, setStudioTool] = useState('article'); // 'article' | 'summary' | 'tags' | 'improve'
  const [studioInputText, setStudioInputText] = useState('');
  const [studioCategory, setStudioCategory] = useState('Flutter');
  const [studioInstruction, setStudioInstruction] = useState('');
  const [studioResult, setStudioResult] = useState(null);
  const [studioLoading, setStudioLoading] = useState(false);
  const [copiedStudio, setCopiedStudio] = useState(false);

  // Sync Tech updates
  const [syncingUpdates, setSyncingUpdates] = useState(false);

  // Show toast notification
  const showNotify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Fetch initial data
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

  // Blog Management handlers
  const handleOpenCreateBlog = () => {
    setEditingBlogId(null);
    setBlogForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      category: 'Flutter',
      tags: '',
      coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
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
      tags: Array.isArray(post.tags) ? post.tags.join(', ') : (post.tags || ''),
      coverImage: post.coverImage || '',
      publishedAt: post.publishedAt ? new Date(post.publishedAt).toISOString().substring(0, 10) : new Date().toISOString().substring(0, 10),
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
        tags: blogForm.tags ? blogForm.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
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
      } catch (err) {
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
    } catch (err) {
      showNotify('Failed to toggle publish status.', 'error');
    }
  };

  // GEMINI AI TOOLS (Triggered in blog modal)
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
    } catch (err) {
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
    } catch (err) {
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
    } catch (err) {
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
    } catch (err) {
      showNotify('Gemini improvement failed.', 'error');
    } finally {
      setAiImprovingContent(false);
    }
  };

  // Tech Update Handlers
  const handleOpenEditUpdate = (item) => {
    setEditingUpdate(item);
    setUpdateForm({
      summary: item.summary || '',
      keyTakeaways: Array.isArray(item.keyTakeaways) ? item.keyTakeaways.join('\n') : (item.keyTakeaways || ''),
      category: item.category || 'Flutter',
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || ''),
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
        keyTakeaways: updateForm.keyTakeaways.split('\n').map((k) => k.trim()).filter(Boolean),
        category: updateForm.category,
        tags: updateForm.tags.split(',').map((t) => t.trim()).filter(Boolean),
        approved: updateForm.approved,
        status: updateForm.status,
      };

      await updateAdminTechUpdate(editingUpdate._id || editingUpdate.id, payload);
      showNotify('Tech update revised successfully.');
      setUpdateModalOpen(false);
      fetchTechUpdates();
      fetchStats();
    } catch (err) {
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
    } catch (err) {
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
      } catch (err) {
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
    } catch (err) {
      showNotify('Sync failed or offline.', 'error');
    } finally {
      setSyncingUpdates(false);
    }
  };

  // Gemini Studio Workbench Trigger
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
        res = await geminiToolGenerateArticle(studioInputText || 'Flutter 3.x Performance Optimization', studioCategory);
      } else if (studioTool === 'summary') {
        res = await geminiToolGenerateSummary('Tech Article', studioInputText);
      } else if (studioTool === 'tags') {
        res = await geminiToolGenerateTags('Tech Topic', studioInputText, studioCategory);
      } else if (studioTool === 'improve') {
        res = await geminiToolImproveContent(studioInputText, studioInstruction || 'Enhance for senior engineering portfolio.');
      }

      if (res && res.success) {
        setStudioResult(res.data);
        showNotify('Gemini generation complete!');
      } else {
        showNotify('Failed to generate response.', 'error');
      }
    } catch (err) {
      showNotify('Gemini API call failed.', 'error');
    } finally {
      setStudioLoading(false);
    }
  };

  // Copy result
  const handleCopyStudioResult = () => {
    if (!studioResult) return;
    const textToCopy = typeof studioResult === 'object' ? JSON.stringify(studioResult, null, 2) : String(studioResult);
    navigator.clipboard.writeText(textToCopy);
    setCopiedStudio(true);
    setTimeout(() => setCopiedStudio(false), 2000);
  };

  // Filtered lists
  const filteredBlogs = blogs.filter((b) => {
    const matchesCategory = blogCategoryFilter === 'ALL' || b.category.toLowerCase() === blogCategoryFilter.toLowerCase();
    const s = blogSearch.toLowerCase();
    const matchesSearch = !s || b.title?.toLowerCase().includes(s) || b.tags?.some((t) => t.toLowerCase().includes(s));
    return matchesCategory && matchesSearch;
  });

  const filteredUpdates = techUpdates.filter((u) => {
    return updateCategoryFilter === 'ALL' || u.category?.toLowerCase() === updateCategoryFilter.toLowerCase();
  });

  return (
    <div className="min-h-screen bg-[#060608] text-white font-sans selection:bg-[#D4FF00] selection:text-black">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl shadow-2xl border text-xs font-mono uppercase tracking-wider flex items-center gap-2.5 backdrop-blur-md ${
              notification.type === 'error'
                ? 'bg-red-950/90 border-red-700 text-red-200'
                : 'bg-neutral-900/90 border-[#D4FF00]/50 text-[#D4FF00]'
            }`}
          >
            {notification.type === 'error' ? (
              <AlertCircle className="w-4 h-4 text-red-400" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-[#D4FF00]" />
            )}
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Navigation Bar */}
      <header className="border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center font-mono font-black text-sm">
              AR
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-white">
                  Abdulla Rauf
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D4FF00]/10 text-[#D4FF00] border border-[#D4FF00]/30 uppercase">
                  ADMIN CONSOLE
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 font-mono hidden sm:block">
                MERN Portfolio Management & Gemini AI Hub
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            {/* Database status indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-[11px] font-mono text-neutral-300">
              <Database className="w-3.5 h-3.5 text-[#D4FF00]" />
              <span>
                Atlas: {stats?.dbConnected ? (
                  <span className="text-[#D4FF00]">ONLINE</span>
                ) : (
                  <span className="text-amber-400">MEMORY SEED</span>
                )}
              </span>
            </div>

            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 text-xs font-mono transition-colors"
            >
              <span>View Site</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-300 border border-red-800/60 text-xs font-mono transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-neutral-800 pb-4 overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: 'Overview & Stats', icon: LayoutDashboard },
            { id: 'blogs', label: 'Blog Management', icon: FileText, count: blogs.length },
            { id: 'tech-updates', label: 'Tech Updates', icon: Radio, count: techUpdates.length },
            { id: 'gemini-studio', label: 'Gemini AI Studio', icon: Sparkles, badge: 'PRO' },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs uppercase tracking-wider transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-white text-black font-bold shadow-lg shadow-white/5'
                    : 'bg-neutral-900/60 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#D4FF00]'}`} />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                      isActive ? 'bg-black text-white' : 'bg-neutral-800 text-neutral-300'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
                {tab.badge && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] bg-[#D4FF00]/20 text-[#D4FF00] font-mono border border-[#D4FF00]/30">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW & STATS */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* 4 Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 relative overflow-hidden group hover:border-neutral-700 transition-colors">
                <div className="flex items-center justify-between text-neutral-400 mb-2">
                  <span className="text-xs uppercase font-mono tracking-widest">Total Blog Posts</span>
                  <FileText className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors" />
                </div>
                <div className="text-3xl font-black tracking-tight text-white">
                  {loadingStats ? '—' : stats?.totalBlogs ?? blogs.length}
                </div>
                <p className="text-[11px] text-neutral-400 mt-2 font-mono flex items-center gap-1">
                  <span className="text-[#D4FF00]">●</span> Portfolio engineering articles
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 relative overflow-hidden group hover:border-neutral-700 transition-colors">
                <div className="flex items-center justify-between text-neutral-400 mb-2">
                  <span className="text-xs uppercase font-mono tracking-widest">Tech Updates</span>
                  <Radio className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors" />
                </div>
                <div className="text-3xl font-black tracking-tight text-white">
                  {loadingStats ? '—' : stats?.totalTechUpdates ?? techUpdates.length}
                </div>
                <p className="text-[11px] text-neutral-400 mt-2 font-mono flex items-center gap-1">
                  <span className="text-[#D4FF00]">●</span> Gemini AI summarized items
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 relative overflow-hidden group hover:border-neutral-700 transition-colors">
                <div className="flex items-center justify-between text-neutral-400 mb-2">
                  <span className="text-xs uppercase font-mono tracking-widest">Published Posts</span>
                  <CheckCircle2 className="w-5 h-5 text-[#D4FF00]" />
                </div>
                <div className="text-3xl font-black tracking-tight text-[#D4FF00]">
                  {loadingStats ? '—' : stats?.publishedPosts ?? blogs.filter((b) => b.status === 'published').length}
                </div>
                <p className="text-[11px] text-neutral-400 mt-2 font-mono">
                  Live on public developer portfolio
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 relative overflow-hidden group hover:border-neutral-700 transition-colors">
                <div className="flex items-center justify-between text-neutral-400 mb-2">
                  <span className="text-xs uppercase font-mono tracking-widest">Draft Posts</span>
                  <Clock className="w-5 h-5 text-amber-400" />
                </div>
                <div className="text-3xl font-black tracking-tight text-amber-400">
                  {loadingStats ? '—' : stats?.draftPosts ?? blogs.filter((b) => b.status === 'draft').length}
                </div>
                <p className="text-[11px] text-neutral-400 mt-2 font-mono">
                  Pending review or AI refinement
                </p>
              </div>
            </div>

            {/* Recent Activity & Quick Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Activity Feed */}
              <div className="lg:col-span-2 p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                      Recent Activity & Feed
                    </h3>
                    <p className="text-xs text-neutral-400">
                      Logged events across blogs, tech radar, and incoming contact requests
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      fetchStats();
                      fetchBlogs();
                      fetchTechUpdates();
                    }}
                    className="p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors"
                    title="Refresh data"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {stats?.recentActivity && stats.recentActivity.length > 0 ? (
                    stats.recentActivity.map((act, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-xl bg-neutral-950/60 border border-neutral-800/80 flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              act.type === 'blog'
                                ? 'bg-blue-400'
                                : act.type === 'tech-update'
                                ? 'bg-[#D4FF00]'
                                : 'bg-purple-400'
                            }`}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-white truncate">
                              {act.title}
                            </p>
                            <p className="text-[10px] text-neutral-400 font-mono">
                              {act.type.toUpperCase()} • {act.meta}
                            </p>
                          </div>
                        </div>
                        <span className="text-[10px] text-neutral-500 font-mono shrink-0">
                          {act.date ? new Date(act.date).toLocaleDateString() : 'Recent'}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-neutral-500 text-xs font-mono">
                      No recent activity recorded yet.
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="p-6 rounded-2xl bg-neutral-900/40 border border-neutral-800 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-1">
                    Command Shortcuts
                  </h3>
                  <p className="text-xs text-neutral-400 mb-6">
                    Quick operations for portfolio maintenance
                  </p>

                  <div className="space-y-3">
                    <button
                      onClick={handleOpenCreateBlog}
                      className="w-full py-3 px-4 rounded-xl bg-white text-black hover:bg-[#D4FF00] font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Plus className="w-4 h-4" /> Create New Article
                    </button>

                    <button
                      onClick={handleSyncUpdatesWithAI}
                      disabled={syncingUpdates}
                      className="w-full py-3 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 border border-neutral-700"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 text-[#D4FF00] ${syncingUpdates ? 'animate-spin' : ''}`} />
                      {syncingUpdates ? 'Syncing Feeds...' : 'Sync Tech Radar Feeds'}
                    </button>

                    <button
                      onClick={() => setActiveTab('gemini-studio')}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-800 hover:from-neutral-800 hover:to-neutral-700 text-[#D4FF00] font-mono text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 border border-[#D4FF00]/30"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Open Gemini AI Studio
                    </button>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-800/80 text-[11px] text-neutral-500 font-mono">
                  Authentication: JWT 7-Day Session • bcrypt Password Encryption
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: BLOG MANAGEMENT */}
        {activeTab === 'blogs' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Blog Bar: Filter, Search, and Create CTA */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              <div className="flex flex-1 items-center gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    type="text"
                    value={blogSearch}
                    onChange={(e) => setBlogSearch(e.target.value)}
                    placeholder="Search articles by title or tag..."
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4FF00] transition-colors"
                  />
                </div>

                <select
                  value={blogCategoryFilter}
                  onChange={(e) => setBlogCategoryFilter(e.target.value)}
                  className="bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-300 focus:outline-none focus:border-[#D4FF00] font-mono"
                >
                  <option value="ALL">All Categories</option>
                  {BLOG_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleOpenCreateBlog}
                className="py-2.5 px-5 rounded-xl bg-white text-black hover:bg-[#D4FF00] font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shrink-0"
              >
                <Plus className="w-4 h-4" /> Create Article
              </button>
            </div>

            {/* Blogs Table / List */}
            <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-neutral-950/80 border-b border-neutral-800 text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    <tr>
                      <th className="py-3.5 px-6">Article</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Status</th>
                      <th className="py-3.5 px-4">Date</th>
                      <th className="py-3.5 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800/60">
                    {loadingBlogs ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-neutral-500 font-mono">
                          Loading blog repository...
                        </td>
                      </tr>
                    ) : filteredBlogs.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-neutral-500 font-mono">
                          No articles found matching filters.
                        </td>
                      </tr>
                    ) : (
                      filteredBlogs.map((post) => {
                        const isPub = post.status === 'published';
                        const postId = post._id || post.id;
                        return (
                          <tr key={postId} className="hover:bg-neutral-800/30 transition-colors">
                            <td className="py-4 px-6">
                              <div className="flex items-center gap-3">
                                {post.coverImage && (
                                  <img
                                    src={post.coverImage}
                                    alt={post.title}
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                    }}
                                    className="w-12 h-12 rounded-lg object-cover bg-neutral-800 shrink-0 border border-neutral-800"
                                  />
                                )}
                                <div className="min-w-0 max-w-md">
                                  <h4 className="text-sm font-bold text-white truncate">
                                    {post.title}
                                  </h4>
                                  <p className="text-[11px] text-neutral-400 font-mono truncate">
                                    /{post.slug}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-4 font-mono">
                              <span className="px-2.5 py-1 rounded-md bg-neutral-800 text-neutral-300 text-[11px] border border-neutral-700/60">
                                {post.category}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-bold ${
                                  isPub
                                    ? 'bg-[#D4FF00]/10 text-[#D4FF00] border border-[#D4FF00]/30'
                                    : 'bg-amber-950/40 text-amber-400 border border-amber-800/40'
                                }`}
                              >
                                {isPub ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                {post.status || 'published'}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-neutral-400 font-mono text-[11px] whitespace-nowrap">
                              {post.publishedAt
                                ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric',
                                    year: 'numeric',
                                  })
                                : '—'}
                            </td>
                            <td className="py-4 px-6 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => handleTogglePublishBlog(postId)}
                                  className={`p-2 rounded-lg border transition-colors ${
                                    isPub
                                      ? 'bg-neutral-800 text-neutral-300 hover:text-amber-400 border-neutral-700'
                                      : 'bg-[#D4FF00]/10 text-[#D4FF00] hover:bg-[#D4FF00]/20 border-[#D4FF00]/30'
                                  }`}
                                  title={isPub ? 'Move to Draft' : 'Publish Article'}
                                >
                                  {isPub ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  onClick={() => handleOpenEditBlog(post)}
                                  className="p-2 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700 border border-neutral-700 transition-colors"
                                  title="Edit Article"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteBlog(postId, post.title)}
                                  className="p-2 rounded-lg bg-red-950/40 text-red-400 hover:bg-red-900/60 border border-red-800/60 transition-colors"
                                  title="Delete Article"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: TECH UPDATE MANAGEMENT */}
        {activeTab === 'tech-updates' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold uppercase tracking-wider text-white">
                  Fetched Tech Radar Updates
                </h3>
                <p className="text-xs text-neutral-400">
                  Manage external intelligence feeds, approve items, and edit AI summaries.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={updateCategoryFilter}
                  onChange={(e) => setUpdateCategoryFilter(e.target.value)}
                  className="bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-neutral-300 focus:outline-none focus:border-[#D4FF00] font-mono"
                >
                  <option value="ALL">All Categories</option>
                  {BLOG_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <button
                  onClick={handleSyncUpdatesWithAI}
                  disabled={syncingUpdates}
                  className="py-2 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-700 text-xs font-mono flex items-center gap-2 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-[#D4FF00] ${syncingUpdates ? 'animate-spin' : ''}`} />
                  {syncingUpdates ? 'Syncing...' : 'Sync with Gemini'}
                </button>
              </div>
            </div>

            {/* Updates Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {loadingUpdates ? (
                <div className="col-span-full py-12 text-center text-neutral-500 font-mono">
                  Loading tech updates...
                </div>
              ) : filteredUpdates.length === 0 ? (
                <div className="col-span-full py-12 text-center text-neutral-500 font-mono">
                  No tech updates found.
                </div>
              ) : (
                filteredUpdates.map((item) => {
                  const updateId = item._id || item.id;
                  const isApproved = item.approved !== false;
                  return (
                    <div
                      key={updateId}
                      className="p-5 rounded-2xl bg-neutral-900/40 border border-neutral-800 hover:border-neutral-700 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        {/* Meta header */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-neutral-800 text-[#D4FF00] border border-neutral-700">
                            {item.category || 'Tech'}
                          </span>
                          <span className="text-[10px] font-mono text-neutral-500">
                            Source: {item.source || 'Public Feed'}
                          </span>
                        </div>

                        {/* Title & Link */}
                        <h4 className="text-sm font-bold text-white mb-2 line-clamp-2">
                          {item.title}
                        </h4>

                        {/* AI Summary */}
                        <div className="p-3 rounded-xl bg-neutral-950/60 border border-neutral-800/80 mb-3">
                          <div className="flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest text-[#D4FF00] mb-1">
                            <Sparkles className="w-3 h-3" />
                            AI Synthesized Summary
                          </div>
                          <p className="text-xs text-neutral-300 leading-relaxed line-clamp-3">
                            {item.summary}
                          </p>
                        </div>

                        {/* Key Takeaways */}
                        {item.keyTakeaways && item.keyTakeaways.length > 0 && (
                          <div className="mb-3 space-y-1">
                            <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-400">
                              Key Takeaways:
                            </span>
                            <ul className="text-xs text-neutral-400 list-disc list-inside space-y-0.5">
                              {item.keyTakeaways.slice(0, 2).map((k, idx) => (
                                <li key={idx} className="truncate">
                                  {k}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Tags */}
                        {item.tags && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {item.tags.map((t, tidx) => (
                              <span
                                key={tidx}
                                className="text-[9px] font-mono px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 border border-neutral-800"
                              >
                                #{t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between gap-2">
                        <button
                          onClick={() => handleToggleApproveUpdate(item)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors ${
                            isApproved
                              ? 'bg-[#D4FF00]/10 text-[#D4FF00] border border-[#D4FF00]/30 hover:bg-neutral-800'
                              : 'bg-neutral-800 text-neutral-400 hover:text-[#D4FF00] border border-neutral-700'
                          }`}
                        >
                          {isApproved ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" /> Approved
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3.5 h-3.5" /> Pending Approval
                            </>
                          )}
                        </button>

                        <div className="flex items-center gap-2">
                          {item.originalUrl && (
                            <a
                              href={item.originalUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="p-1.5 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white border border-neutral-700 transition-colors"
                              title="Original Article"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <button
                            onClick={() => handleOpenEditUpdate(item)}
                            className="p-1.5 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-700 transition-colors"
                            title="Edit AI Summary"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteUpdate(updateId, item.title)}
                            className="p-1.5 rounded-lg bg-red-950/40 text-red-400 hover:bg-red-900/60 border border-red-800/60 transition-colors"
                            title="Delete Update"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}

        {/* TAB 4: GEMINI AI STUDIO */}
        {activeTab === 'gemini-studio' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-neutral-900/80 to-neutral-950 border border-neutral-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4FF00]/5 rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-2xl">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#D4FF00] mb-2">
                  <Sparkles className="w-4 h-4" />
                  Gemini AI Server Command Suite
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-2">
                  Backend AI Generation Studio
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  All requests execute securely on Node.js using Google Gemini models. API keys remain protected and are never transmitted to client browsers.
                </p>
              </div>

              {/* Tool Selector Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6">
                {[
                  { id: 'article', label: 'Generate Article', icon: Wand2 },
                  { id: 'summary', label: 'Generate Summary', icon: FileText },
                  { id: 'tags', label: 'Generate Tags', icon: Tag },
                  { id: 'improve', label: 'Improve Content', icon: Sparkles },
                ].map((t) => {
                  const Icon = t.icon;
                  const isCur = studioTool === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        setStudioTool(t.id);
                        setStudioResult(null);
                      }}
                      className={`p-3 rounded-xl border text-xs font-mono flex items-center justify-center gap-2 transition-all ${
                        isCur
                          ? 'bg-[#D4FF00] text-black font-bold border-[#D4FF00] shadow-md shadow-[#D4FF00]/20'
                          : 'bg-neutral-900/80 text-neutral-300 border-neutral-800 hover:border-neutral-700'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tool Input Form */}
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                      {studioTool === 'article'
                        ? 'Topic / Prompt'
                        : studioTool === 'improve'
                        ? 'Content to Refine'
                        : 'Source Content / Article Text'}
                    </label>
                    <textarea
                      rows={studioTool === 'article' ? 3 : 5}
                      value={studioInputText}
                      onChange={(e) => setStudioInputText(e.target.value)}
                      placeholder={
                        studioTool === 'article'
                          ? 'e.g. Building an enterprise Flutter app with BLoC and Offline-First SQLite sync'
                          : 'Paste raw technical draft or content to process with Gemini...'
                      }
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                      Category Context
                    </label>
                    <select
                      value={studioCategory}
                      onChange={(e) => setStudioCategory(e.target.value)}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-3 text-xs text-neutral-300 focus:outline-none focus:border-[#D4FF00] font-mono"
                    >
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>

                    {studioTool === 'improve' && (
                      <div className="mt-3">
                        <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1.5">
                          Tone / Instruction
                        </label>
                        <input
                          type="text"
                          value={studioInstruction}
                          onChange={(e) => setStudioInstruction(e.target.value)}
                          placeholder="e.g. Make it more concise & editorial"
                          className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-2.5 text-xs text-white focus:outline-none focus:border-[#D4FF00]"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    onClick={handleExecuteStudioTool}
                    disabled={studioLoading}
                    className="py-2.5 px-6 rounded-xl bg-white text-black hover:bg-[#D4FF00] font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-2 shadow-lg disabled:opacity-50"
                  >
                    {studioLoading ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Generating with Gemini...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" /> Run Gemini Tool
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Tool Result Viewer */}
              {studioResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 pt-6 border-t border-neutral-800"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4FF00] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> Gemini AI Response
                    </span>
                    <button
                      onClick={handleCopyStudioResult}
                      className="px-3 py-1 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-[11px] font-mono flex items-center gap-1.5 transition-colors"
                    >
                      {copiedStudio ? <Check className="w-3 h-3 text-[#D4FF00]" /> : <Copy className="w-3 h-3" />}
                      {copiedStudio ? 'Copied' : 'Copy Output'}
                    </button>
                  </div>

                  <div className="p-4 rounded-xl bg-neutral-950 border border-neutral-800 font-mono text-xs text-neutral-200 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-96 overflow-y-auto">
                    {typeof studioResult === 'object'
                      ? JSON.stringify(studioResult, null, 2)
                      : String(studioResult)}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </main>

      {/* MODAL 1: CREATE / EDIT BLOG POST WITH INTEGRATED GEMINI TOOLS */}
      <AnimatePresence>
        {blogModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto backdrop-blur-md bg-black/80">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-4xl w-full p-6 sm:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight flex items-center gap-2">
                    {editingBlogId ? 'Edit Article' : 'Create New Article'}
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-800 text-[#D4FF00] border border-neutral-700">
                      EDITORIAL CMS
                    </span>
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Full CRUD fields with backend Gemini AI assist tools
                  </p>
                </div>
                <button
                  onClick={() => setBlogModalOpen(false)}
                  className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Gemini AI Floating Toolstrip */}
              <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-neutral-950 to-neutral-900 border border-neutral-800/80">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#D4FF00] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Gemini AI Assistant Tools
                  </span>
                  <span className="text-[10px] font-mono text-neutral-500">Secure Backend Service</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={handleGeminiGenerateSummary}
                    disabled={aiGeneratingSummary}
                    className="py-2 px-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors border border-neutral-700 disabled:opacity-50"
                  >
                    {aiGeneratingSummary ? (
                      <div className="w-3 h-3 border-2 border-[#D4FF00] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Wand2 className="w-3 h-3 text-[#D4FF00]" />
                    )}
                    Generate Summary
                  </button>

                  <button
                    type="button"
                    onClick={handleGeminiGenerateTags}
                    disabled={aiGeneratingTags}
                    className="py-2 px-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors border border-neutral-700 disabled:opacity-50"
                  >
                    {aiGeneratingTags ? (
                      <div className="w-3 h-3 border-2 border-[#D4FF00] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Tag className="w-3 h-3 text-[#D4FF00]" />
                    )}
                    Generate Tags
                  </button>

                  <button
                    type="button"
                    onClick={handleGeminiGenerateArticle}
                    disabled={aiGeneratingArticle}
                    className="py-2 px-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors border border-neutral-700 disabled:opacity-50"
                  >
                    {aiGeneratingArticle ? (
                      <div className="w-3 h-3 border-2 border-[#D4FF00] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Sparkles className="w-3 h-3 text-[#D4FF00]" />
                    )}
                    Generate Article
                  </button>

                  <button
                    type="button"
                    onClick={handleGeminiImproveContent}
                    disabled={aiImprovingContent}
                    className="py-2 px-3 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-[11px] font-mono flex items-center justify-center gap-1.5 transition-colors border border-neutral-700 disabled:opacity-50"
                  >
                    {aiImprovingContent ? (
                      <div className="w-3 h-3 border-2 border-[#D4FF00] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <RefreshCw className="w-3 h-3 text-[#D4FF00]" />
                    )}
                    Improve Content
                  </button>
                </div>
              </div>

              {/* Form Fields */}
              <form onSubmit={handleSaveBlog} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                      Title *
                    </label>
                    <input
                      type="text"
                      value={blogForm.title}
                      onChange={handleTitleChange}
                      placeholder="e.g. Architecting Flutter IoT Systems"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                      Slug *
                    </label>
                    <input
                      type="text"
                      value={blogForm.slug}
                      onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                      placeholder="architecting-flutter-iot-systems"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] font-mono"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                      Category
                    </label>
                    <select
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-neutral-300 focus:outline-none focus:border-[#D4FF00] font-mono"
                    >
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                      Status
                    </label>
                    <select
                      value={blogForm.status}
                      onChange={(e) => setBlogForm({ ...blogForm, status: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-neutral-300 focus:outline-none focus:border-[#D4FF00] font-mono"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                      Publish Date
                    </label>
                    <input
                      type="date"
                      value={blogForm.publishedAt}
                      onChange={(e) => setBlogForm({ ...blogForm, publishedAt: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-neutral-300 focus:outline-none focus:border-[#D4FF00] font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                    Cover Image URL
                  </label>
                  <input
                    type="url"
                    value={blogForm.coverImage}
                    onChange={(e) => setBlogForm({ ...blogForm, coverImage: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                    Excerpt (Short summary)
                  </label>
                  <textarea
                    rows={2}
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    placeholder="Brief 1-2 sentence overview for the article preview card..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                    Tags (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={blogForm.tags}
                    onChange={(e) => setBlogForm({ ...blogForm, tags: e.target.value })}
                    placeholder="Flutter, Clean Architecture, BLoC, MQTT"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                    Article Content (Markdown supported) *
                  </label>
                  <textarea
                    rows={8}
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    placeholder="# Introduction..."
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#D4FF00] font-mono"
                    required
                  />
                </div>

                {/* Modal Footer Buttons */}
                <div className="pt-4 border-t border-neutral-800 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setBlogModalOpen(false)}
                    className="py-2.5 px-4 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white text-xs font-mono transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingBlog}
                    className="py-2.5 px-6 rounded-lg bg-white text-black hover:bg-[#D4FF00] font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-2 shadow-lg disabled:opacity-50"
                  >
                    {savingBlog ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Save & Commit Article
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: EDIT TECH UPDATE */}
      <AnimatePresence>
        {updateModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto backdrop-blur-md bg-black/80">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-6">
                <div>
                  <h3 className="text-base font-bold text-white uppercase tracking-tight">
                    Edit Tech Radar Update
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Refine AI summary, key takeaways, and approval state
                  </p>
                </div>
                <button
                  onClick={() => setUpdateModalOpen(false)}
                  className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSaveUpdate} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                    Article Title (Read-only)
                  </label>
                  <p className="text-xs font-semibold text-neutral-300 bg-neutral-950 p-3 rounded-lg border border-neutral-800">
                    {editingUpdate?.title}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                      Category
                    </label>
                    <select
                      value={updateForm.category}
                      onChange={(e) => setUpdateForm({ ...updateForm, category: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-neutral-300 focus:outline-none focus:border-[#D4FF00] font-mono"
                    >
                      {BLOG_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                      Approval & Status
                    </label>
                    <div className="flex items-center gap-3 pt-2">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-mono text-neutral-300">
                        <input
                          type="checkbox"
                          checked={updateForm.approved}
                          onChange={(e) => setUpdateForm({ ...updateForm, approved: e.target.checked })}
                          className="rounded bg-neutral-950 border-neutral-800 text-[#D4FF00] focus:ring-0"
                        />
                        <span>Approved for Public</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                    AI Summary
                  </label>
                  <textarea
                    rows={4}
                    value={updateForm.summary}
                    onChange={(e) => setUpdateForm({ ...updateForm, summary: e.target.value })}
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#D4FF00] leading-relaxed"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                    Key Takeaways (One per line)
                  </label>
                  <textarea
                    rows={4}
                    value={updateForm.keyTakeaways}
                    onChange={(e) => setUpdateForm({ ...updateForm, keyTakeaways: e.target.value })}
                    placeholder="Bullet point 1&#10;Bullet point 2"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#D4FF00] font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-widest text-neutral-300 mb-1">
                    Technology Tags (Comma-separated)
                  </label>
                  <input
                    type="text"
                    value={updateForm.tags}
                    onChange={(e) => setUpdateForm({ ...updateForm, tags: e.target.value })}
                    placeholder="Flutter, Dart, Mobile"
                    className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#D4FF00] font-mono"
                  />
                </div>

                <div className="pt-4 border-t border-neutral-800 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setUpdateModalOpen(false)}
                    className="py-2.5 px-4 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white text-xs font-mono transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingUpdate}
                    className="py-2.5 px-6 rounded-lg bg-white text-black hover:bg-[#D4FF00] font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-2 shadow-lg disabled:opacity-50"
                  >
                    {savingUpdate ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Save Changes
                      </>
                    )}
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
