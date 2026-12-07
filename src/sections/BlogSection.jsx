import React, { useState, useEffect } from 'react';
import { Search, Sparkles, Clock, Calendar, ArrowRight } from 'lucide-react';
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
  const remainingArticles = blogs.filter(
    (b) => b._id !== featuredArticle?._id && b.slug !== featuredArticle?.slug
  );

  return (
    <section id="blog" className="bg-[#F3EFE6] border-b border-[#1D1D1B]/20 px-5 sm:px-10 py-14 sm:py-18">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block px-2.5 py-0.5 bg-[#F27BA5] text-[#1D1D1B] font-mono text-[10px] font-bold uppercase tracking-wider">
            NOTES // PUBLICATIONS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl uppercase text-[#1D1D1B] leading-tight">
            WHAT&apos;S HAPPENING IN <span className="font-serif italic font-normal">tech</span>.
          </h2>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#6E6A61] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full bg-white border border-[#1D1D1B]/30 pl-9 pr-4 py-2 font-mono text-xs text-[#1D1D1B] focus:outline-none focus:border-[#1D1D1B]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 pb-6 border-b border-[#1D1D1B]/20 mb-8">
        {FILTERS.map((filter) => {
          const isSelected = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 font-mono text-[10px] font-bold uppercase cursor-pointer border transition-colors ${
                isSelected
                  ? 'bg-[#1D1D1B] text-[#F3EFE6] border-[#1D1D1B]'
                  : 'bg-white text-[#1D1D1B] border-[#1D1D1B]/20 hover:bg-[#F6B81D]'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {featuredArticle && (
        <div className="bg-white border border-[#1D1D1B]/25 p-6 sm:p-8 mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold">
              <span className="px-2 py-0.5 bg-[#F6B81D] text-[#1D1D1B]">FEATURED</span>
              <span className="px-2 py-0.5 bg-[#1885D8] text-white">{featuredArticle.category}</span>
            </div>
            <h3 className="font-bold text-2xl text-[#1D1D1B]">{featuredArticle.title}</h3>
            <p className="text-xs sm:text-sm text-[#4A4944] leading-relaxed">{featuredArticle.excerpt}</p>
            <div className="flex items-center gap-4 font-mono text-[10px] text-[#6E6A61]">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#EE4B22]" />
                {new Date(featuredArticle.publishedAt || Date.now()).toLocaleDateString()}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-[#1885D8]" />
                {featuredArticle.readTime || '6 min read'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2.5 lg:border-l lg:border-[#1D1D1B]/15 lg:pl-6">
            <button
              type="button"
              onClick={() => setReadingArticle(featuredArticle)}
              className="w-full py-2.5 px-4 bg-[#1D1D1B] text-[#F3EFE6] hover:bg-[#EE4B22] font-mono text-xs font-bold uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>Read Article</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleOpenAISummarizer(featuredArticle)}
              className="notebook-btn w-full py-2 px-4 font-mono text-xs font-bold uppercase flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#EE4B22]" />
              <span>Gemini Summary</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {remainingArticles.map((article, idx) => (
          <article key={article.slug || idx} className="notebook-card p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between font-mono text-[10px] border-b border-[#1D1D1B]/10 pb-2">
                <span className="px-2 py-0.5 bg-[#F27BA5] text-[#1D1D1B] font-bold uppercase">
                  {article.category}
                </span>
                <span className="text-[#6E6A61]">
                  {new Date(article.publishedAt || Date.now()).toLocaleDateString()}
                </span>
              </div>
              <h3 className="font-bold text-base text-[#1D1D1B] line-clamp-2">{article.title}</h3>
              <p className="text-xs text-[#6E6A61] leading-relaxed line-clamp-3">{article.excerpt}</p>
            </div>

            <div className="pt-3 border-t border-[#1D1D1B]/10 flex items-center justify-between font-mono text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setReadingArticle(article)}
                className="inline-flex items-center gap-1 text-[#1D1D1B] hover:text-[#EE4B22] cursor-pointer"
              >
                <span>READ</span>
                <ArrowRight className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => handleOpenAISummarizer(article)}
                className="px-2 py-0.5 bg-[#F6B81D] text-[10px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3" /> GEMINI
              </button>
            </div>
          </article>
        ))}
      </div>

      {blogs.length === 0 && !loading && (
        <div className="text-center py-10 bg-white border border-[#1D1D1B]/20 font-mono text-xs">
          No articles match your criteria.
        </div>
      )}

      <ArticleReadingModal
        article={readingArticle}
        onClose={() => setReadingArticle(null)}
        onSummarizeWithAI={handleOpenAISummarizer}
      />
    </section>
  );
};

export default BlogSection;
