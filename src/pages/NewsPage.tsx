import React, { useState } from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import PageMeta from '@/components/common/PageMeta';
import { NewsGridSkeleton, EmptyState } from '@/components/common/Skeletons';
import { Link } from 'react-router-dom';
import { useCMS } from '@/contexts/CMSContext';
import { Calendar, Search, ArrowRight, Tag } from 'lucide-react';

const CATEGORIES = ['All', 'Sports', 'Islamic Life', 'Academics', 'Infrastructure', 'Ceremony'];

const NewsPage: React.FC = () => {
  const { news, newsLoading } = useCMS();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const published = news.filter(n => n.status === 'published');
  const filtered = published
    .filter(n => activeCategory === 'All' || n.category === activeCategory)
    .filter(n => !search || n.title.toLowerCase().includes(search.toLowerCase()) || n.excerpt.toLowerCase().includes(search.toLowerCase()));

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <PublicLayout>
      <PageMeta
        title="News"
        description="Read the latest news from AKAIS — academic achievements, sports results, Islamic activities, infrastructure updates, and school announcements."
        path="/news"
      />
      {/* Hero */}
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">News & Events</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Stay <span className="text-school-green">Connected</span>
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              Latest news, events and announcements from Al-Khulafau Arashiduun Islamic Senior High School.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Search + Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search news..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    activeCategory === cat
                      ? 'bg-school-green text-white'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* News Grid */}
          {newsLoading ? (
            <NewsGridSkeleton count={6} />
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article, index) => (
                <article
                  key={article.id}
                  className="group rounded-lg border border-border overflow-hidden hover:shadow-hover hover:-translate-y-0.5 transition-all duration-300 opacity-0 intersect:opacity-100"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="aspect-video bg-muted overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="text-xs text-school-maroon font-medium bg-secondary/10 px-2 py-0.5 rounded flex items-center gap-1">
                        <Tag size={10} />{article.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar size={10} />{formatDate(article.publishedAt)}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm leading-snug mb-2 group-hover:text-school-green transition-colors">
                      <Link to={`/news/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3 mb-3">
                      {article.excerpt}
                    </p>
                    <Link
                      to={`/news/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs text-school-green font-medium hover:gap-2 transition-all"
                    >
                      Read More <ArrowRight size={11} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Search size={36} />}
              title={search ? 'No articles match your search.' : 'No news published yet.'}
              description={search ? 'Try a different keyword or clear the search.' : 'Check back soon for the latest school news.'}
            />
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

export default NewsPage;
