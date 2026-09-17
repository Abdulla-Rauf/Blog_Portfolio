import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, Clock, Calendar, ArrowRight, BookOpen, Tag, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { fetchBlogs } from '../services/api';
import ArticleReadingModal from '../components/blog/ArticleReadingModal';

const FILTERS = ['ALL', 'FLUTTER', 'AI', 'WEB', 'IOT', 'CLOUD', 'DEVOPS'];

export const BlogSection = () => {
  const { setAiSummaryModal } = usePortfolio();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState(null);

  const loadBlogs = async (filter, query) => {
    try {
      setLoading(true);
      const res = await fetchBlogs(filter === 'ALL' ? '' : filter, query);
      if (res.success && res.data) {
        setBlogs(res.data);
      }
    } catch (err) {
      console.error('Failed to load blogs:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      loadBlogs(activeFilter, searchQuery);
    }, 250);
    return () => clearTimeout(delayDebounce);
  }, [activeFilter, searchQuery]);

  const handleOpenAISummarizer = (article) => {
    setAiSummaryModal({
      isOpen: true,
      title: article.title,
      content: article.content || article.excerpt,
    });
  };

  const featuredArticle = blogs.find((b) => b.featured) || blogs[0];
  const remainingArticles = blogs.filter((b) => b._id !== featuredArticle?._id && b.slug !== featuredArticle?.slug);

  return (
    <section
      id="blog"
      className="py-28 sm:py-36 bg-obsidian-950 border-b border-white/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Kicker */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-[#D4FF00] font-bold uppercase tracking-widest px-2.5 py-1 bg-[#D4FF00]/10 border border-[#D4FF00]/30">
            SECTION 08 / TECH BLOG
          </span>
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
            Engineering Publications & Gemini AI Summarization
          </span>
        </div>

        {/* Blog Hero Headline: Exact requested "WHAT'S HAPPENING IN TECH." */}
        <div className="mb-14 max-w-4xl space-y-4">
          <h2 className="font-display font-black text-4xl sm:text-6xl lg:text-[76px] uppercase tracking-tight text-white leading-none">
            WHAT'S HAPPENING IN TECH.
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base md:text-lg leading-relaxed font-sans">
            Thoughts, experiments & what's changing in tech. In-depth architectural breakdowns covering Flutter performance, Gemini AI orchestration, and edge IoT protocols.
          </p>
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-12">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-2 md:pb-0">
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 font-display text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap border cursor-pointer select-none ${
                    isSelected
                      ? 'bg-volt text-black border-volt font-black'
                      : 'bg-surface text-offwhite-400 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles & tags..."
              className="w-full bg-surface border border-white/15 pl-9 pr-4 py-2 text-xs font-sans text-white focus:outline-none focus:border-volt placeholder-zinc-500"
            />
          </div>
        </div>

        {/* Featured Article Layout */}
        {featuredArticle && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="editorial-card p-8 sm:p-12 mb-12 border-volt/40 bg-surface-card hover:border-volt transition-all relative group"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-2.5 py-0.5 bg-volt text-black font-mono text-[11px] font-black uppercase tracking-wider">
                    FEATURED
                  </span>
                  <span className="px-2 py-0.5 bg-surface border border-white/15 font-mono text-[10px] text-offwhite-300 uppercase">
                    {featuredArticle.category}
                  </span>
                  <span className="px-2 py-0.5 bg-volt/10 text-volt border border-volt/30 font-mono text-[10px] uppercase flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> AI Summary Available
                  </span>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white uppercase tracking-tight group-hover:text-volt transition-colors">
                  {featuredArticle.title}
                </h3>

                <p className="text-offwhite-200 text-sm sm:text-base leading-relaxed font-sans max-w-3xl">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-offwhite-400 pt-2">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-volt" />
                    {new Date(featuredArticle.publishedAt || Date.now()).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-volt" />
                    {featuredArticle.readTime || '6 min read'}
                  </span>
                </div>
              </div>

              {/* Featured Actions */}
              <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-4 pt-4 lg:pt-0 lg:border-l lg:border-white/10 lg:pl-8">
                {featuredArticle.aiKeyTakeaways && (
                  <div className="space-y-2 p-3.5 bg-obsidian-900 border border-white/5">
                    <div className="font-mono text-[10px] text-volt uppercase tracking-wider font-bold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Core AI Takeaway
                    </div>
                    <div className="text-xs text-offwhite-300 line-clamp-3">
                      {featuredArticle.aiKeyTakeaways[0]}
                    </div>
                  </div>
                )}

                <div className="space-y-2.5">
                  <button
                    onClick={() => setReadingArticle(featuredArticle)}
                    className="w-full py-3.5 bg-white text-black font-display text-xs font-black uppercase tracking-wider hover:bg-volt transition-all text-center flex items-center justify-center gap-2 cursor-pointer select-none"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleOpenAISummarizer(featuredArticle)}
                    className="w-full py-2.5 bg-surface border border-white/15 text-offwhite-300 hover:text-volt hover:border-volt font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer select-none"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-volt" />
                    <span>Summarize With Gemini</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {remainingArticles.map((article, idx) => (
            <motion.article
              key={article.slug || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="editorial-card p-6 sm:p-8 flex flex-col justify-between space-y-6 group hover:border-volt/50 transition-all"
            >
              <div className="space-y-4">
                {/* Header: Category + AI Badge + Date */}
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="px-2 py-0.5 bg-surface border border-white/15 font-mono text-[10px] text-volt uppercase font-bold tracking-wider">
                    {article.category}
                  </span>

                  <span className="font-mono text-[11px] text-zinc-500">
                    {new Date(article.publishedAt || Date.now()).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-black text-xl text-white uppercase tracking-tight group-hover:text-volt transition-colors line-clamp-2">
                  {article.title}
                </h3>

                {/* Summary / Excerpt */}
                <p className="text-offwhite-300 text-xs sm:text-sm leading-relaxed font-sans line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Reading Time */}
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                  <Clock className="w-3.5 h-3.5 text-volt" />
                  <span>{article.readTime || '5 min read'}</span>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => setReadingArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-display font-bold uppercase tracking-wider text-white hover:text-volt transition-colors cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleOpenAISummarizer(article)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-volt hover:underline cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Gemini AI</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {blogs.length === 0 && !loading && (
          <div className="text-center py-16 border border-white/10 bg-surface p-8 space-y-2">
            <div className="font-display font-bold text-white text-lg uppercase">
              No articles match your criteria
            </div>
            <p className="text-xs font-mono text-offwhite-400">
              Try adjusting your category filter or search query.
            </p>
          </div>
        )}
      </div>

      {/* Full Article Reading Modal */}
      <ArticleReadingModal
        article={readingArticle}
        onClose={() => setReadingArticle(null)}
        onSummarizeWithAI={handleOpenAISummarizer}
      />
    </section>
  );
};

export default BlogSection;
