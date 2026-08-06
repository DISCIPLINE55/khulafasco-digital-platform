import React from 'react';
import { useParams, Link } from 'react-router-dom';
import PublicLayout from '@/components/layouts/PublicLayout';
import PageMeta from '@/components/common/PageMeta';
import { useCMS } from '@/contexts/CMSContext';
import { Calendar, User, Tag, ArrowLeft } from 'lucide-react';

const NewsDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { news } = useCMS();
  const article = news.find(n => n.slug === slug);

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  if (!article) {
    return (
      <PublicLayout>
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h1 className="text-2xl font-bold mb-3">Article Not Found</h1>
          <p className="text-muted-foreground mb-6">This article may have been removed or the URL is incorrect.</p>
          <Link to="/news" className="inline-flex items-center gap-2 text-school-green font-medium hover:underline">
            <ArrowLeft size={14} /> Back to News
          </Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <PageMeta
        title={article.title}
        description={article.excerpt || `Read the full article: ${article.title} — AKAIS News`}
        path={`/news/${article.slug}`}
        image={article.imageUrl || undefined}
        type="article"
      />
      <article className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Back */}
        <Link to="/news" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-school-green transition-colors mb-8">
          <ArrowLeft size={14} /> Back to News
        </Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-xs text-school-maroon font-medium bg-secondary/10 px-2 py-0.5 rounded flex items-center gap-1">
            <Tag size={10} />{article.category}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Calendar size={10} />{formatDate(article.publishedAt)}
          </span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <User size={10} />{article.author}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-4xl font-extrabold leading-tight mb-6">{article.title}</h1>

        {/* Cover Image */}
        <div className="w-full aspect-video rounded-lg overflow-hidden bg-muted mb-8">
          <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
        </div>

        {/* Content */}
        <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-4">
          {article.content.split('\n').map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-10 pt-6 border-t border-border">
          <Link to="/news" className="inline-flex items-center gap-1.5 text-sm text-school-green font-medium hover:underline">
            <ArrowLeft size={14} /> All News & Events
          </Link>
        </div>
      </article>
    </PublicLayout>
  );
};

export default NewsDetailPage;
